use 'strict'

const { NodeSDK } = require('@opentelemetry/sdk-node');
const {ressourcesfromattributes} = require('@opentelemetry/resources');
const { ATTR_SERVICE_NAME } = require('@opentelemetry/semantic-conventions');
const { OTPLtracerExporter } = require('@opentelemetry/exporter-trace-otlp-http');

const tracerExporter = new OTPLtracerExporter({
    url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://jaeger:4318/v1/traces'
});


const  sdk = new NodeSDK({
    ressources: ressourcesfromattributes({
        [ATTR_SERVICE_NAME]: process.env.OTEL_SERVICE_NAME || 'todo-app'
    }),
    traceExporter,
    instrumentations: [getNodeAutoInstrumentations()]
});