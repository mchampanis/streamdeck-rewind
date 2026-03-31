import streamDeck, { type KeyDownEvent, SingletonAction } from "@elgato/streamdeck";
import { getStatus, rewind } from "../rewind-client";

export class SaveAction extends SingletonAction {
	override readonly manifestId = "com.mchampanis.rewind.save";

	override async onKeyDown(ev: KeyDownEvent): Promise<void> {
		const status = await getStatus();
		if (!status || status.clip_duration_s == null) {
			await ev.action.showAlert();
			return;
		}

		try {
			const res = await rewind("save");
			if (res.ok) {
				await ev.action.showOk();
			} else {
				streamDeck.logger.error(`Save failed: ${res.error}`);
				await ev.action.showAlert();
			}
		} catch (err) {
			streamDeck.logger.error(`Save error: ${err}`);
			await ev.action.showAlert();
		}
	}
}
