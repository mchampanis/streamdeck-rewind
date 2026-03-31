import streamDeck, { type KeyAction, type KeyDownEvent, SingletonAction, type WillAppearEvent, type WillDisappearEvent } from "@elgato/streamdeck";
import { getStatus, rewind } from "../rewind-client";

export class PlayStopAction extends SingletonAction {
	override readonly manifestId = "com.mchampanis.rewind.play-stop";

	private pollTimers = new Map<string, ReturnType<typeof setInterval>>();

	override async onWillAppear(ev: WillAppearEvent): Promise<void> {
		const id = ev.action.id;
		this.pollTimers.set(id, setInterval(() => this.syncState(ev), 1500));
		await this.syncState(ev);
	}

	override async onWillDisappear(ev: WillDisappearEvent): Promise<void> {
		const id = ev.action.id;
		const timer = this.pollTimers.get(id);
		if (timer) {
			clearInterval(timer);
			this.pollTimers.delete(id);
		}
	}

	override async onKeyDown(ev: KeyDownEvent): Promise<void> {
		const key = ev.action as KeyAction;
		const status = await getStatus();
		if (!status) {
			await key.showAlert();
			return;
		}

		try {
			if (status.playing) {
				const res = await rewind("stop");
				if (!res.ok) {
					await key.showAlert();
					return;
				}
				await key.setState(0);
			} else {
				if (status.clip_duration_s == null) {
					await key.showAlert();
					return;
				}
				const res = await rewind("play");
				if (res.ok) {
					await key.setState(1);
				} else {
					await key.showAlert();
				}
			}
		} catch (err) {
			streamDeck.logger.error(`Play/stop error: ${err}`);
			await key.showAlert();
		}
	}

	private async syncState(ev: WillAppearEvent): Promise<void> {
		try {
			const status = await getStatus();
			if (!status) return;
			const key = ev.action as KeyAction;
			await key.setState(status.playing ? 1 : 0);
		} catch {
			// Action context may be stale; ignore.
		}
	}
}
