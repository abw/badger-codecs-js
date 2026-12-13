import { Buffer } from 'node:buffer'
import { CodecFunction, Config, Decoder, Encoder } from './types.js'

const config: Config  = opts => ({ ...opts })
const encode: Encoder = data => Buffer.from(data as string).toString('base64')
const decode: Decoder = text => Buffer.from(text, 'base64').toString('utf8')

export const base64Codec: CodecFunction = () => ({ encode, decode, config })

export default base64Codec

