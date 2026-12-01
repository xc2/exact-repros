package exact.app

import dev.exact.canvas.ExactModule
import org.json.JSONObject

class Module : ExactModule() {
    override fun call(request: JSONObject): JSONObject =
        if (request.optString("op") == "hello") JSONObject().put("hello", "from native")
        else JSONObject().put("error", "unknown op")
}
