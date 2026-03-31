import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

// Response shape from the rewind CLI.
export interface RewindResponse {
	ok: boolean;
	data?: Record<string, unknown>;
	error?: string;
}

export interface RewindStatus {
	buffer_capacity_s: number;
	buffer_available_s: number;
	sample_rate: number;
	channels: number;
	capture_device: string;
	playback_device: string;
	capturing: boolean;
	playing: boolean;
	clip_duration_s?: number;
}

// Locate rewind.exe: check the default install location first, then fall back to PATH.
function findRewindPath(): string {
	const localAppData = process.env.LOCALAPPDATA ?? "";
	const installed = join(localAppData, "rewind", "rewind.exe");
	if (existsSync(installed)) return installed;
	// Fall back to PATH.
	return "rewind";
}

const rewindPath = findRewindPath();

// Run a rewind CLI command and return the parsed JSON response.
export function rewind(cmd: string, args: string[] = []): Promise<RewindResponse> {
	return new Promise((resolve, reject) => {
		execFile(rewindPath, [cmd, ...args], { timeout: 10_000 }, (err, stdout, stderr) => {
			if (err) {
				reject(new Error(stderr || err.message));
				return;
			}
			try {
				resolve(JSON.parse(stdout) as RewindResponse);
			} catch {
				reject(new Error(`Bad response: ${stdout}`));
			}
		});
	});
}

// Convenience: get daemon status. Returns null if daemon is unreachable.
export async function getStatus(): Promise<RewindStatus | null> {
	try {
		const res = await rewind("status");
		if (res.ok && res.data) return res.data as unknown as RewindStatus;
		return null;
	} catch {
		return null;
	}
}
