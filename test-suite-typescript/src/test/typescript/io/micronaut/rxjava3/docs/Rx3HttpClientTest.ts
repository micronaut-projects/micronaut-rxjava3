import { Property } from "java:io.micronaut.context.annotation";
import { HttpRequest } from "java:io.micronaut.http";
// tag::imports[]
import { Client } from "java:io.micronaut.http.client.annotation";
import { Rx3HttpClient, Rx3SseClient, Rx3StreamingHttpClient } from "java:io.micronaut.rxjava3.http.client";
import { Inject } from "java:jakarta.inject";
// end::imports[]
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { String as JavaString } from "java:java.lang";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { Message } from "./Message";

@Property({ name: "spec.name", value: "Rx3HttpClientTest" })
@MicronautTest
export class Rx3HttpClientTest {

    // tag::clients[]
    @Inject @Client("/") private httpClient!: Rx3HttpClient; // <1>
    @Inject @Client("/") private sseClient!: Rx3SseClient; // <2>
    @Inject @Client("/") private streamingClient!: Rx3StreamingHttpClient; // <3>
    // end::clients[]

    @Test
    async theRegularClientReturnsTheBody(): Promise<void> {
        // tag::retrieve[]
        const greeting = await this.httpClient.retrieve("/hello").firstOrErrorStage();
        // end::retrieve[]
        Assertions.assertEquals("Hello World", greeting);
    }

    @Test
    async theStreamingClientStreamsTheItems(): Promise<void> {
        const words: string[] = [];
        for await (const message of this.streamingClient.jsonStream(HttpRequest.GET("/hello/stream"), Message)) {
            words.push(message.text);
        }
        Assertions.assertEquals("Hello World", words.join(" "));
    }

    @Test
    async theSseClientStreamsTheEvents(): Promise<void> {
        const words: (string | null)[] = [];
        for await (const event of this.sseClient.eventStream(HttpRequest.GET("/hello/events"), JavaString)) {
            words.push(event.getData());
        }
        Assertions.assertEquals("Hello World", words.join(" "));
    }
}
