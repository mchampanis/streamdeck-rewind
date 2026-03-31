import streamDeck, { type KeyDownEvent, SingletonAction } from "@elgato/streamdeck";
import { rewind } from "../rewind-client";

export class ClipAction extends SingletonAction {
	override readonly manifestId = "com.mchampanis.rewind.clip";

	override async onKeyDown(ev: KeyDownEvent): Promise<void> {
		const raw = (ev.payload.settings as Record<string, unknown>).duration;
		const duration = Number(raw) || 15;
		try {
			const res = await rewind("clip", [String(duration)]);
			if (res.ok) {
				await ev.action.showOk();
			} else {
				streamDeck.logger.error(`Clip failed: ${res.error}`);
				await ev.action.showAlert();
			}
		} catch (err) {
			streamDeck.logger.error(`Clip error: ${err}`);
			await ev.action.showAlert();
		}
	}
}
