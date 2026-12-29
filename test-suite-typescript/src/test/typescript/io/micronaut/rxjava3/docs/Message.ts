import { Serdeable } from "java:io.micronaut.serde.annotation";

@Serdeable
export class Message {
    constructor(readonly text: string) {
    }
}
