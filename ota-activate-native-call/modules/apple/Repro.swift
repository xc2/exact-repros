import Foundation

final class Repro: ExactModule {
    override func call(_ request: [String: Any]) -> [String: Any] {
        request["op"] as? String == "hello" ? ["hello": "from native"] : ["error": "unknown op"]
    }
}
let exactModule: ExactModule.Type = Repro.self
