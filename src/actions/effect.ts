import streamDeck, { type KeyDownEvent, SingletonAction } from "@elgato/streamdeck";
import { getStatus, rewind } from "../rewind-client";

export class EffectAction extends SingletonAction {
	override readonly manifestId = "com.mchampanis.rewind.effect";

	override async onKeyDown(ev: KeyDownEvent): Promise<void> {
		const preset = (ev.payload.settings as Record<string, unknown>).preset as string | undefined;
		if (!preset) {
			streamDeck.logger.error("Effect: no preset configured");
			await ev.action.showAlert();
			return;
		}

		const status = await getStatus();
		if (!status || status.clip_duration_s == null) {
			await ev.action.showAlert();
			return;
		}

		try {
			const res = await rewind("yassify", [preset]);
			if (res.ok) {
				await ev.action.showOk();
			} else {
				streamDeck.logger.error(`Effect failed: ${res.error}`);
				await ev.action.showAlert();
			}
		} catch (err) {
			streamDeck.logger.error(`Effect error: ${err}`);
			await ev.action.showAlert();
		}
	}
}
