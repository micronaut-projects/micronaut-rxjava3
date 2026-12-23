package io.micronaut.rxjava3.docs

import io.micronaut.context.annotation.Requires
import io.micronaut.http.MediaType
import io.micronaut.http.annotation.{Controller, Get}
import io.micronaut.http.sse.Event
import io.reactivex.rxjava3.core.Flowable

@Requires(property = "spec.name", value = "Rx3HttpClientTest")
@Controller("/hello")
class HelloController:

  @Get(produces = Array(MediaType.TEXT_PLAIN))
  def hello(): String = "Hello World"

  @Get(value = "/stream", produces = Array(MediaType.APPLICATION_JSON_STREAM))
  def stream(): Flowable[Message] = Flowable.just(Message("Hello"), Message("World"))

  @Get(value = "/events", produces = Array(MediaType.TEXT_EVENT_STREAM))
  def events(): Flowable[Event[String]] = Flowable.just(Event.of("Hello"), Event.of("World"))
