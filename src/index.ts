import json   from './Json.js'
import yaml   from './Yaml.js'
import base64 from './Base64.js'
import { fail } from '@abw/badger-utils'
import { Codec, CodecFunction, Config, ConfigObject, Decoder, Encoder } from './types.js'

export * from './types.js'

export const codecs: Record<string, CodecFunction> = {
  json, yaml, base64,
  yml: yaml,
  jsn: json,
}

const copyConfig: Config = opts => ({ ...opts })

export const addCodec = (name: string, encode: Encoder, decode: Decoder, config: Config = copyConfig): CodecFunction =>
  codecs[name.toLowerCase()] = () => ({ encode, decode, config })

export const codec = (name: string, options?: ConfigObject) : Codec =>
  name.includes('+')
    ? codecChain(name, options)
    : (codecs[name.toLowerCase()] || fail(`Invalid codec: ${name}`))(options)

export const codecConfig = (name: string, options?: ConfigObject): ConfigObject =>
  codec(name).config(options)

export const codecChain = (chain: string, options?: ConfigObject): Codec => {
  const names    = chain.split(/\s*\+\s*/)
  const encoders: Codec[] = names.map( name => codec(name, options) )
  const decoders = [...encoders].reverse()
  const encode: Encoder = data => encoders
    .reduce<unknown>(
      (result, codec) => codec.encode(result),
      data
    ) as string
  const decode: Decoder = data => decoders
    .reduce<unknown>(
      (result, codec) => codec.decode(result as string),
      data
    )
  return { encode, decode, config: copyConfig }
}

// export default codecs
