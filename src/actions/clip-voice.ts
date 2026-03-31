import streamDeck, { type KeyDownEvent, SingletonAction } from "@elgato/streamdeck";
import { rewind } from "../rewind-client";

export class ClipVoiceAction extends SingletonAction {
	override readonly manifestId = "com.mchampanis.rewind.clip-voice";

	override async onKeyDown(ev: KeyDownEvent): Promise<void> {
		const raw = (ev.payload.settings as Record<string, unknown>).duration;
		const duration = Number(raw) || 30;
		try {
			const res = await rewind("clip", ["voice", String(duration)]);
			if (res.ok) {
				await ev.action.showOk();
			} else {
				streamDeck.logger.error(`Clip voice failed: ${res.error}`);
				await ev.action.showAlert();
			}
		} catch (err) {
			streamDeck.logger.error(`Clip voice error: ${err}`);
			await ev.action.showAlert();
		}
	}
}
