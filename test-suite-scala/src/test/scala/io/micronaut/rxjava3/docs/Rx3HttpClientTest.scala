package io.micronaut.rxjava3.docs

import io.micronaut.context.annotation.Property
import io.micronaut.http.HttpRequest
import io.micronaut.test.extensions.junit5.annotation.MicronautTest
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test

// tag::imports[]
import io.micronaut.http.client.annotation.Client
import io.micronaut.rxjava3.http.client.{Rx3HttpClient, Rx3SseClient, Rx3StreamingHttpClient}
// end::imports[]

import java.util

@Property(name = "spec.name", value = "Rx3HttpClientTest")
@MicronautTest
// tag::clients[]
class Rx3HttpClientTest(
  @Client("/") httpClient: Rx3HttpClient, // <1>
  @Client("/") sseClient: Rx3SseClient, // <2>
  @Client("/") streamingClient: Rx3StreamingHttpClient // <3>
):
// end::clients[]

  @Test
  def theRegularClientReturnsRxJavaTypes(): Unit =
    // tag::retrieve[]
    val greeting = httpClient.retrieve("/hello").blockingFirst()
    // end::retrieve[]
    assertEquals("Hello World", greeting)

  @Test
  def theStreamingClientReturnsAFlowableOfTheStreamedItems(): Unit =
    val words = streamingClient.jsonStream(HttpRequest.GET[Any]("/hello/stream"), classOf[Message])
      .map(_.text)
      .toList()
      .blockingGet()
    assertEquals(util.List.of("Hello", "World"), words)

  @Test
  def theSseClientReturnsAFlowableOfEvents(): Unit =
    val words = sseClient.eventStream(HttpRequest.GET[Any]("/hello/events"), classOf[String])
      .map(_.getData)
      .toList()
      .blockingGet()
    assertEquals(util.List.of("Hello", "World"), words)
