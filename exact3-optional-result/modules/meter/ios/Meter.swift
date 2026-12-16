import ExactAppModules
import struct ExactModules.CallContext

final class MeterModule: ExactModule {
    func measure(context: CallContext, args: LocalMeter_MeasureArgs) async throws -> Reading {
        Reading(value: args.ready ? 42 : nil)
    }
}
