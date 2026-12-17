declare namespace Cloudflare {
	interface Env {
		Cursors: DurableObjectNamespace<import("./cursors").Cursors>;
	}
}
