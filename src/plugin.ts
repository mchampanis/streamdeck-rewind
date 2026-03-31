import streamDeck from "@elgato/streamdeck";

import { ClipAction } from "./actions/clip";
import { ClipVoiceAction } from "./actions/clip-voice";
import { PlayStopAction } from "./actions/play-stop";
import { SaveAction } from "./actions/save";
import { EffectAction } from "./actions/effect";

streamDeck.actions.registerAction(new ClipAction());
streamDeck.actions.registerAction(new ClipVoiceAction());
streamDeck.actions.registerAction(new PlayStopAction());
streamDeck.actions.registerAction(new SaveAction());
streamDeck.actions.registerAction(new EffectAction());

streamDeck.connect();
