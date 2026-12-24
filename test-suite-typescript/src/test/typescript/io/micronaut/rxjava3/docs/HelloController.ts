import { Requires } from "java:io.micronaut.context.annotation";
import { MediaType } from "java:io.micronaut.http";
import { Controller, Get } from "java:io.micronaut.http.annotation";
import { Event } from "java:io.micronaut.http.sse";
import { Message } from "./Message";

@Requires({ property: "spec.name", value: "Rx3HttpClientTest" })
@Controller("/hello")
export class HelloController {

    @Get({ produces: MediaType.TEXT_PLAIN })
    hello(): string {
        return "Hello World";
    }

    @Get({ value: "/stream", produces: MediaType.APPLICATION_JSON_STREAM })
    async *stream(): AsyncIterable<Message> {
        yield new Message("Hello");
        yield new Message("World");
    }

    @Get({ value: "/events", produces: MediaType.TEXT_EVENT_STREAM })
    async *events(): AsyncIterable<Event<string>> {
        yield Event.of("Hello");
        yield Event.of("World");
    }
}
