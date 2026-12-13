"use strict";
var Mp4Muxer = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __accessCheck = (obj, member, msg) => {
    if (!member.has(obj))
      throw TypeError("Cannot " + msg);
  };
  var __privateGet = (obj, member, getter) => {
    __accessCheck(obj, member, "read from private field");
    return getter ? getter.call(obj) : member.get(obj);
  };
  var __privateAdd = (obj, member, value) => {
    if (member.has(obj))
      throw TypeError("Cannot add the same private member more than once");
    member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  };
  var __privateSet = (obj, member, value, setter) => {
    __accessCheck(obj, member, "write to private field");
    setter ? setter.call(obj, value) : member.set(obj, value);
    return value;
  };
  var __privateWrapper = (obj, member, setter, getter) => ({
    set _(value) {
      __privateSet(obj, member, value, setter);
    },
    get _() {
      return __privateGet(obj, member, getter);
    }
  });
  var __privateMethod = (obj, member, method) => {
    __accessCheck(obj, member, "access private method");
    return method;
  };

  // src/index.ts
  var src_exports = {};
  __export(src_exports, {
    ArrayBufferTarget: () => ArrayBufferTarget,
    FileSystemWritableFileStreamTarget: () => FileSystemWritableFileStreamTarget,
    Muxer: () => Muxer,
    StreamTarget: () => StreamTarget
  });

  // src/misc.ts
  var bytes = new Uint8Array(8);
  var view = new DataView(bytes.buffer);
  var u8 = (value) => {
    return [(value % 256 + 256) % 256];
  };
  var u16 = (value) => {
    view.setUint16(0, value, false);
    return [bytes[0], bytes[1]];
  };
  var i16 = (value) => {
    view.setInt16(0, value, false);
    return [bytes[0], bytes[1]];
  };
  var u24 = (value) => {
    view.setUint32(0, value, false);
    return [bytes[1], bytes[2], bytes[3]];
  };
  var u32 = (value) => {
    view.setUint32(0, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var i32 = (value) => {
    view.setInt32(0, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var u64 = (value) => {
    view.setUint32(0, Math.floor(value / 2 ** 32), false);
    view.setUint32(4, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7]];
  };
  var fixed_8_8 = (value) => {
    view.setInt16(0, 2 ** 8 * value, false);
    return [bytes[0], bytes[1]];
  };
  var fixed_16_16 = (value) => {
    view.setInt32(0, 2 ** 16 * value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var fixed_2_30 = (value) => {
    view.setInt32(0, 2 ** 30 * value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var ascii = (text, nullTerminated = false) => {
    let bytes2 = Array(text.length).fill(null).map((_, i) => text.charCodeAt(i));
    if (nullTerminated)
      bytes2.push(0);
    return bytes2;
  };
  var last = (arr) => {
    return arr && arr[arr.length - 1];
  };
  var lastPresentedSample = (samples) => {
    let result = void 0;
    for (let sample of samples) {
      if (!result || sample.presentationTimestamp > result.presentationTimestamp) {
        result = sample;
      }
    }
    return result;
  };
  var intoTimescale = (timeInSeconds, timescale, round = true) => {
    let value = timeInSeconds * timescale;
    return round ? Math.round(value) : value;
  };
  var rotationMatrix = (rotationInDegrees) => {
    let theta = rotationInDegrees * (Math.PI / 180);
    let cosTheta = Math.cos(theta);
    let sinTheta = Math.sin(theta);
    return [
      cosTheta,
      sinTheta,
      0,
      -sinTheta,
      cosTheta,
      0,
      0,
      0,
      1
    ];
  };
  var IDENTITY_MATRIX = rotationMatrix(0);
  var matrixToBytes = (matrix) => {
    return [
      fixed_16_16(matrix[0]),
      fixed_16_16(matrix[1]),
      fixed_2_30(matrix[2]),
      fixed_16_16(matrix[3]),
      fixed_16_16(matrix[4]),
      fixed_2_30(matrix[5]),
      fixed_16_16(matrix[6]),
      fixed_16_16(matrix[7]),
      fixed_2_30(matrix[8])
    ];
  };
  var deepClone = (x) => {
    if (!x)
      return x;
    if (typeof x !== "object")
      return x;
    if (Array.isArray(x))
      return x.map(deepClone);
    return Object.fromEntries(Object.entries(x).map(([key, value]) => [key, deepClone(value)]));
  };
  var isU32 = (value) => {
    return value >= 0 && value < 2 ** 32;
  };

  // src/box.ts
  var box = (type, contents, children) => ({
    type,
    contents: contents && new Uint8Array(contents.flat(10)),
    children
  });
  var fullBox = (type, version, flags, contents, children) => box(
    type,
    [u8(version), u24(flags), contents ?? []],
    children
  );
  var ftyp = (details) => {
    let minorVersion = 512;
    if (details.fragmented)
      return box("ftyp", [
        ascii("iso5"),
        // Major brand
        u32(minorVersion),
        // Minor version
        // Compatible brands
        ascii("iso5"),
        ascii("iso6"),
        ascii("mp41")
      ]);
    return box("ftyp", [
      ascii("isom"),
      // Major brand
      u32(minorVersion),
      // Minor version
      // Compatible brands
      ascii("isom"),
      details.holdsAvc ? ascii("avc1") : [],
      ascii("mp41")
    ]);
  };
  var mdat = (reserveLargeSize) => ({ type: "mdat", largeSize: reserveLargeSize });
  var free = (size) => ({ type: "free", size });
  var moov = (tracks, creationTime, fragmented = false) => box("moov", null, [
    mvhd(creationTime, tracks),
    ...tracks.map((x) => trak(x, creationTime)),
    fragmented ? mvex(tracks) : null
  ]);
  var mvhd = (creationTime, tracks) => {
    let duration = intoTimescale(Math.max(
      0,
      ...tracks.filter((x) => x.samples.length > 0).map((x) => {
        const lastSample = lastPresentedSample(x.samples);
        return lastSample.presentationTimestamp + lastSample.duration;
      })
    ), GLOBAL_TIMESCALE);
    let nextTrackId = Math.max(...tracks.map((x) => x.id)) + 1;
    let needsU64 = !isU32(creationTime) || !isU32(duration);
    let u32OrU64 = needsU64 ? u64 : u32;
    return fullBox("mvhd", +needsU64, 0, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(GLOBAL_TIMESCALE),
      // Timescale
      u32OrU64(duration),
      // Duration
      fixed_16_16(1),
      // Preferred rate
      fixed_8_8(1),
      // Preferred volume
      Array(10).fill(0),
      // Reserved
      matrixToBytes(IDENTITY_MATRIX),
      // Matrix
      Array(24).fill(0),
      // Pre-defined
      u32(nextTrackId)
      // Next track ID
    ]);
  };
  var trak = (track, creationTime) => box("trak", null, [
    tkhd(track, creationTime),
    mdia(track, creationTime)
  ]);
  var tkhd = (track, creationTime) => {
    let lastSample = lastPresentedSample(track.samples);
    let durationInGlobalTimescale = intoTimescale(
      lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0,
      GLOBAL_TIMESCALE
    );
    let needsU64 = !isU32(creationTime) || !isU32(durationInGlobalTimescale);
    let u32OrU64 = needsU64 ? u64 : u32;
    let matrix;
    if (track.info.type === "video") {
      matrix = typeof track.info.rotation === "number" ? rotationMatrix(track.info.rotation) : track.info.rotation;
    } else {
      matrix = IDENTITY_MATRIX;
    }
    return fullBox("tkhd", +needsU64, 3, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(track.id),
      // Track ID
      u32(0),
      // Reserved
      u32OrU64(durationInGlobalTimescale),
      // Duration
      Array(8).fill(0),
      // Reserved
      u16(0),
      // Layer
      u16(0),
      // Alternate group
      fixed_8_8(track.info.type === "audio" ? 1 : 0),
      // Volume
      u16(0),
      // Reserved
      matrixToBytes(matrix),
      // Matrix
      fixed_16_16(track.info.type === "video" ? track.info.width : 0),
      // Track width
      fixed_16_16(track.info.type === "video" ? track.info.height : 0)
      // Track height
    ]);
  };
  var mdia = (track, creationTime) => box("mdia", null, [
    mdhd(track, creationTime),
    hdlr(track.info.type === "video" ? "vide" : "soun"),
    minf(track)
  ]);
  var mdhd = (track, creationTime) => {
    let lastSample = lastPresentedSample(track.samples);
    let localDuration = intoTimescale(
      lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0,
      track.timescale
    );
    let needsU64 = !isU32(creationTime) || !isU32(localDuration);
    let u32OrU64 = needsU64 ? u64 : u32;
    return fullBox("mdhd", +needsU64, 0, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(track.timescale),
      // Timescale
      u32OrU64(localDuration),
      // Duration
      u16(21956),
      // Language ("und", undetermined)
      u16(0)
      // Quality
    ]);
  };
  var hdlr = (componentSubtype) => fullBox("hdlr", 0, 0, [
    ascii("mhlr"),
    // Component type
    ascii(componentSubtype),
    // Component subtype
    u32(0),
    // Component manufacturer
    u32(0),
    // Component flags
    u32(0),
    // Component flags mask
    ascii("mp4-muxer-hdlr", true)
    // Component name
  ]);
  var minf = (track) => box("minf", null, [
    track.info.type === "video" ? vmhd() : smhd(),
    dinf(),
    stbl(track)
  ]);
  var vmhd = () => fullBox("vmhd", 0, 1, [
    u16(0),
    // Graphics mode
    u16(0),
    // Opcolor R
    u16(0),
    // Opcolor G
    u16(0)
    // Opcolor B
  ]);
  var smhd = () => fullBox("smhd", 0, 0, [
    u16(0),
    // Balance
    u16(0)
    // Reserved
  ]);
  var dinf = () => box("dinf", null, [
    dref()
  ]);
  var dref = () => fullBox("dref", 0, 0, [
    u32(1)
    // Entry count
  ], [
    url()
  ]);
  var url = () => fullBox("url ", 0, 1);
  var stbl = (track) => {
    const needsCtts = track.compositionTimeOffsetTable.length > 1 || track.compositionTimeOffsetTable.some((x) => x.sampleCompositionTimeOffset !== 0);
    return box("stbl", null, [
      stsd(track),
      stts(track),
      stss(track),
      stsc(track),
      stsz(track),
      stco(track),
      needsCtts ? ctts(track) : null
    ]);
  };
  var stsd = (track) => fullBox("stsd", 0, 0, [
    u32(1)
    // Entry count
  ], [
    track.info.type === "video" ? videoSampleDescription(
      VIDEO_CODEC_TO_BOX_NAME[track.info.codec],
      track
    ) : soundSampleDescription(
      AUDIO_CODEC_TO_BOX_NAME[track.info.codec],
      track
    )
  ]);
  var videoSampleDescription = (compressionType, track) => box(compressionType, [
    Array(6).fill(0),
    // Reserved
    u16(1),
    // Data reference index
    u16(0),
    // Pre-defined
    u16(0),
    // Reserved
    Array(12).fill(0),
    // Pre-defined
    u16(track.info.width),
    // Width
    u16(track.info.height),
    // Height
    u32(4718592),
    // Horizontal resolution
    u32(4718592),
    // Vertical resolution
    u32(0),
    // Reserved
    u16(1),
    // Frame count
    Array(32).fill(0),
    // Compressor name
    u16(24),
    // Depth
    i16(65535)
    // Pre-defined
  ], [
    VIDEO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track),
    track.info.decoderConfig.colorSpace ? colr(track) : null
  ]);
  var COLOR_PRIMARIES_MAP = {
    "bt709": 1,
    // ITU-R BT.709
    "bt470bg": 5,
    // ITU-R BT.470BG
    "smpte170m": 6
    // ITU-R BT.601 525 - SMPTE 170M
  };
  var TRANSFER_CHARACTERISTICS_MAP = {
    "bt709": 1,
    // ITU-R BT.709
    "smpte170m": 6,
    // SMPTE 170M
    "iec61966-2-1": 13
    // IEC 61966-2-1
  };
  var MATRIX_COEFFICIENTS_MAP = {
    "rgb": 0,
    // Identity
    "bt709": 1,
    // ITU-R BT.709
    "bt470bg": 5,
    // ITU-R BT.470BG
    "smpte170m": 6
    // SMPTE 170M
  };
  var colr = (track) => box("colr", [
    ascii("nclx"),
    // Colour type
    u16(COLOR_PRIMARIES_MAP[track.info.decoderConfig.colorSpace.primaries]),
    // Colour primaries
    u16(TRANSFER_CHARACTERISTICS_MAP[track.info.decoderConfig.colorSpace.transfer]),
    // Transfer characteristics
    u16(MATRIX_COEFFICIENTS_MAP[track.info.decoderConfig.colorSpace.matrix]),
    // Matrix coefficients
    u8((track.info.decoderConfig.colorSpace.fullRange ? 1 : 0) << 7)
    // Full range flag
  ]);
  var avcC = (track) => track.info.decoderConfig && box("avcC", [
    // For AVC, description is an AVCDecoderConfigurationRecord, so nothing else to do here
    ...new Uint8Array(track.info.decoderConfig.description)
  ]);
  var hvcC = (track) => track.info.decoderConfig && box("hvcC", [
    // For HEVC, description is a HEVCDecoderConfigurationRecord, so nothing else to do here
    ...new Uint8Array(track.info.decoderConfig.description)
  ]);
  var vpcC = (track) => {
    if (!track.info.decoderConfig) {
      return null;
    }
    let decoderConfig = track.info.decoderConfig;
    if (!decoderConfig.colorSpace) {
      throw new Error(`'colorSpace' is required in the decoder config for VP9.`);
    }
    let parts = decoderConfig.codec.split(".");
    let profile = Number(parts[1]);
    let level = Number(parts[2]);
    let bitDepth = Number(parts[3]);
    let chromaSubsampling = 0;
    let thirdByte = (bitDepth << 4) + (chromaSubsampling << 1) + Number(decoderConfig.colorSpace.fullRange);
    let colourPrimaries = 2;
    let transferCharacteristics = 2;
    let matrixCoefficients = 2;
    return fullBox("vpcC", 1, 0, [
      u8(profile),
      // Profile
      u8(level),
      // Level
      u8(thirdByte),
      // Bit depth, chroma subsampling, full range
      u8(colourPrimaries),
      // Colour primaries
      u8(transferCharacteristics),
      // Transfer characteristics
      u8(matrixCoefficients),
      // Matrix coefficients
      u16(0)
      // Codec initialization data size
    ]);
  };
  var av1C = () => {
    let marker = 1;
    let version = 1;
    let firstByte = (marker << 7) + version;
    return box("av1C", [
      firstByte,
      0,
      0,
      0
    ]);
  };
  var soundSampleDescription = (compressionType, track) => box(compressionType, [
    Array(6).fill(0),
    // Reserved
    u16(1),
    // Data reference index
    u16(0),
    // Version
    u16(0),
    // Revision level
    u32(0),
    // Vendor
    u16(track.info.numberOfChannels),
    // Number of channels
    u16(16),
    // Sample size (bits)
    u16(0),
    // Compression ID
    u16(0),
    // Packet size
    fixed_16_16(track.info.sampleRate)
    // Sample rate
  ], [
    AUDIO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track)
  ]);
  var esds = (track) => {
    let description = new Uint8Array(track.info.decoderConfig.description);
    return fullBox("esds", 0, 0, [
      // https://stackoverflow.com/a/54803118
      u32(58753152),
      // TAG(3) = Object Descriptor ([2])
      u8(32 + description.byteLength),
      // length of this OD (which includes the next 2 tags)
      u16(1),
      // ES_ID = 1
      u8(0),
      // flags etc = 0
      u32(75530368),
      // TAG(4) = ES Descriptor ([2]) embedded in above OD
      u8(18 + description.byteLength),
      // length of this ESD
      u8(64),
      // MPEG-4 Audio
      u8(21),
      // stream type(6bits)=5 audio, flags(2bits)=1
      u24(0),
      // 24bit buffer size
      u32(130071),
      // max bitrate
      u32(130071),
      // avg bitrate
      u32(92307584),
      // TAG(5) = ASC ([2],[3]) embedded in above OD
      u8(description.byteLength),
      // length
      ...description,
      u32(109084800),
      // TAG(6)
      u8(1),
      // length
      u8(2)
      // data
    ]);
  };
  var dOps = (track) => {
    let preskip = 3840;
    let gain = 0;
    const description = track.info.decoderConfig?.description;
    if (description) {
      if (description.byteLength < 18) {
        throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");
      }
      const view2 = ArrayBuffer.isView(description) ? new DataView(description.buffer, description.byteOffset, description.byteLength) : new DataView(description);
      preskip = view2.getUint16(10, true);
      gain = view2.getInt16(14, true);
    }
    return box("dOps", [
      u8(0),
      // Version
      u8(track.info.numberOfChannels),
      // OutputChannelCount
      u16(preskip),
      u32(track.info.sampleRate),
      // InputSampleRate
      fixed_8_8(gain),
      // OutputGain
      u8(0)
      // ChannelMappingFamily
    ]);
  };
  var stts = (track) => {
    return fullBox("stts", 0, 0, [
      u32(track.timeToSampleTable.length),
      // Number of entries
      track.timeToSampleTable.map((x) => [
        // Time-to-sample table
        u32(x.sampleCount),
        // Sample count
        u32(x.sampleDelta)
        // Sample duration
      ])
    ]);
  };
  var stss = (track) => {
    if (track.samples.every((x) => x.type === "key"))
      return null;
    let keySamples = [...track.samples.entries()].filter(([, sample]) => sample.type === "key");
    return fullBox("stss", 0, 0, [
      u32(keySamples.length),
      // Number of entries
      keySamples.map(([index]) => u32(index + 1))
      // Sync sample table
    ]);
  };
  var stsc = (track) => {
    return fullBox("stsc", 0, 0, [
      u32(track.compactlyCodedChunkTable.length),
      // Number of entries
      track.compactlyCodedChunkTable.map((x) => [
        // Sample-to-chunk table
        u32(x.firstChunk),
        // First chunk
        u32(x.samplesPerChunk),
        // Samples per chunk
        u32(1)
        // Sample description index
      ])
    ]);
  };
  var stsz = (track) => fullBox("stsz", 0, 0, [
    u32(0),
    // Sample size (0 means non-constant size)
    u32(track.samples.length),
    // Number of entries
    track.samples.map((x) => u32(x.size))
    // Sample size table
  ]);
  var stco = (track) => {
    if (track.finalizedChunks.length > 0 && last(track.finalizedChunks).offset >= 2 ** 32) {
      return fullBox("co64", 0, 0, [
        u32(track.finalizedChunks.length),
        // Number of entries
        track.finalizedChunks.map((x) => u64(x.offset))
        // Chunk offset table
      ]);
    }
    return fullBox("stco", 0, 0, [
      u32(track.finalizedChunks.length),
      // Number of entries
      track.finalizedChunks.map((x) => u32(x.offset))
      // Chunk offset table
    ]);
  };
  var ctts = (track) => {
    return fullBox("ctts", 0, 0, [
      u32(track.compositionTimeOffsetTable.length),
      // Number of entries
      track.compositionTimeOffsetTable.map((x) => [
        // Time-to-sample table
        u32(x.sampleCount),
        // Sample count
        u32(x.sampleCompositionTimeOffset)
        // Sample offset
      ])
    ]);
  };
  var mvex = (tracks) => {
    return box("mvex", null, tracks.map(trex));
  };
  var trex = (track) => {
    return fullBox("trex", 0, 0, [
      u32(track.id),
      // Track ID
      u32(1),
      // Default sample description index
      u32(0),
      // Default sample duration
      u32(0),
      // Default sample size
      u32(0)
      // Default sample flags
    ]);
  };
  var moof = (sequenceNumber, tracks) => {
    return box("moof", null, [
      mfhd(sequenceNumber),
      ...tracks.map(traf)
    ]);
  };
  var mfhd = (sequenceNumber) => {
    return fullBox("mfhd", 0, 0, [
      u32(sequenceNumber)
      // Sequence number
    ]);
  };
  var fragmentSampleFlags = (sample) => {
    let byte1 = 0;
    let byte2 = 0;
    let byte3 = 0;
    let byte4 = 0;
    let sampleIsDifferenceSample = sample.type === "delta";
    byte2 |= +sampleIsDifferenceSample;
    if (sampleIsDifferenceSample) {
      byte1 |= 1;
    } else {
      byte1 |= 2;
    }
    return byte1 << 24 | byte2 << 16 | byte3 << 8 | byte4;
  };
  var traf = (track) => {
    return box("traf", null, [
      tfhd(track),
      tfdt(track),
      trun(track)
    ]);
  };
  var tfhd = (track) => {
    let tfFlags = 0;
    tfFlags |= 8;
    tfFlags |= 16;
    tfFlags |= 32;
    tfFlags |= 131072;
    let referenceSample = track.currentChunk.samples[1] ?? track.currentChunk.samples[0];
    let referenceSampleInfo = {
      duration: referenceSample.timescaleUnitsToNextSample,
      size: referenceSample.size,
      flags: fragmentSampleFlags(referenceSample)
    };
    return fullBox("tfhd", 0, tfFlags, [
      u32(track.id),
      // Track ID
      u32(referenceSampleInfo.duration),
      // Default sample duration
      u32(referenceSampleInfo.size),
      // Default sample size
      u32(referenceSampleInfo.flags)
      // Default sample flags
    ]);
  };
  var tfdt = (track) => {
    return fullBox("tfdt", 1, 0, [
      u64(intoTimescale(track.currentChunk.startTimestamp, track.timescale))
      // Base Media Decode Time
    ]);
  };
  var trun = (track) => {
    let allSampleDurations = track.currentChunk.samples.map((x) => x.timescaleUnitsToNextSample);
    let allSampleSizes = track.currentChunk.samples.map((x) => x.size);
    let allSampleFlags = track.currentChunk.samples.map(fragmentSampleFlags);
    let allSampleCompositionTimeOffsets = track.currentChunk.samples.map((x) => intoTimescale(x.presentationTimestamp - x.decodeTimestamp, track.timescale));
    let uniqueSampleDurations = new Set(allSampleDurations);
    let uniqueSampleSizes = new Set(allSampleSizes);
    let uniqueSampleFlags = new Set(allSampleFlags);
    let uniqueSampleCompositionTimeOffsets = new Set(allSampleCompositionTimeOffsets);
    let firstSampleFlagsPresent = uniqueSampleFlags.size === 2 && allSampleFlags[0] !== allSampleFlags[1];
    let sampleDurationPresent = uniqueSampleDurations.size > 1;
    let sampleSizePresent = uniqueSampleSizes.size > 1;
    let sampleFlagsPresent = !firstSampleFlagsPresent && uniqueSampleFlags.size > 1;
    let sampleCompositionTimeOffsetsPresent = uniqueSampleCompositionTimeOffsets.size > 1 || [...uniqueSampleCompositionTimeOffsets].some((x) => x !== 0);
    let flags = 0;
    flags |= 1;
    flags |= 4 * +firstSampleFlagsPresent;
    flags |= 256 * +sampleDurationPresent;
    flags |= 512 * +sampleSizePresent;
    flags |= 1024 * +sampleFlagsPresent;
    flags |= 2048 * +sampleCompositionTimeOffsetsPresent;
    return fullBox("trun", 1, flags, [
      u32(track.currentChunk.samples.length),
      // Sample count
      u32(track.currentChunk.offset - track.currentChunk.moofOffset || 0),
      // Data offset
      firstSampleFlagsPresent ? u32(allSampleFlags[0]) : [],
      track.currentChunk.samples.map((_, i) => [
        sampleDurationPresent ? u32(allSampleDurations[i]) : [],
        // Sample duration
        sampleSizePresent ? u32(allSampleSizes[i]) : [],
        // Sample size
        sampleFlagsPresent ? u32(allSampleFlags[i]) : [],
        // Sample flags
        // Sample composition time offsets
        sampleCompositionTimeOffsetsPresent ? i32(allSampleCompositionTimeOffsets[i]) : []
      ])
    ]);
  };
  var mfra = (tracks) => {
    return box("mfra", null, [
      ...tracks.map(tfra),
      mfro()
    ]);
  };
  var tfra = (track, trackIndex) => {
    let version = 1;
    return fullBox("tfra", version, 0, [
      u32(track.id),
      // Track ID
      u32(63),
      // This specifies that traf number, trun number and sample number are 32-bit ints
      u32(track.finalizedChunks.length),
      // Number of entries
      track.finalizedChunks.map((chunk) => [
        u64(intoTimescale(chunk.startTimestamp, track.timescale)),
        // Time
        u64(chunk.moofOffset),
        // moof offset
        u32(trackIndex + 1),
        // traf number
        u32(1),
        // trun number
        u32(1)
        // Sample number
      ])
    ]);
  };
  var mfro = () => {
    return fullBox("mfro", 0, 0, [
      // This value needs to be overwritten manually from the outside, where the actual size of the enclosing mfra box
      // is known
      u32(0)
      // Size
    ]);
  };
  var VIDEO_CODEC_TO_BOX_NAME = {
    "avc": "avc1",
    "hevc": "hvc1",
    "vp9": "vp09",
    "av1": "av01"
  };
  var VIDEO_CODEC_TO_CONFIGURATION_BOX = {
    "avc": avcC,
    "hevc": hvcC,
    "vp9": vpcC,
    "av1": av1C
  };
  var AUDIO_CODEC_TO_BOX_NAME = {
    "aac": "mp4a",
    "opus": "Opus"
  };
  var AUDIO_CODEC_TO_CONFIGURATION_BOX = {
    "aac": esds,
    "opus": dOps
  };

  // src/target.ts
  var isTarget = Symbol("isTarget");
  var Target = class {
  };
  isTarget;
  var ArrayBufferTarget = class extends Target {
    constructor() {
      super(...arguments);
      this.buffer = null;
    }
  };
  var StreamTarget = class extends Target {
    constructor(options) {
      super();
      this.options = options;
      if (typeof options !== "object") {
        throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");
      }
      if (options.onData) {
        if (typeof options.onData !== "function") {
          throw new TypeError("options.onData, when provided, must be a function.");
        }
        if (options.onData.length < 2) {
          throw new TypeError(
            "options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs."
          );
        }
      }
      if (options.chunked !== void 0 && typeof options.chunked !== "boolean") {
        throw new TypeError("options.chunked, when provided, must be a boolean.");
      }
      if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize < 1024)) {
        throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");
      }
    }
  };
  var FileSystemWritableFileStreamTarget = class extends Target {
    constructor(stream, options) {
      super();
      this.stream = stream;
      this.options = options;
      if (!(stream instanceof FileSystemWritableFileStream)) {
        throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");
      }
      if (options !== void 0 && typeof options !== "object") {
        throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");
      }
      if (options) {
        if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize <= 0)) {
          throw new TypeError("options.chunkSize, when provided, must be a positive integer");
        }
      }
    }
  };

  // src/writer.ts
  var _helper, _helperView;
  var Writer = class {
    constructor() {
      this.pos = 0;
      __privateAdd(this, _helper, new Uint8Array(8));
      __privateAdd(this, _helperView, new DataView(__privateGet(this, _helper).buffer));
      /**
       * Stores the position from the start of the file to where boxes elements have been written. This is used to
       * rewrite/edit elements that were already added before, and to measure sizes of things.
       */
      this.offsets = /* @__PURE__ */ new WeakMap();
    }
    /** Sets the current position for future writes to a new one. */
    seek(newPos) {
      this.pos = newPos;
    }
    writeU32(value) {
      __privateGet(this, _helperView).setUint32(0, value, false);
      this.write(__privateGet(this, _helper).subarray(0, 4));
    }
    writeU64(value) {
      __privateGet(this, _helperView).setUint32(0, Math.floor(value / 2 ** 32), false);
      __privateGet(this, _helperView).setUint32(4, value, false);
      this.write(__privateGet(this, _helper).subarray(0, 8));
    }
    writeAscii(text) {
      for (let i = 0; i < text.length; i++) {
        __privateGet(this, _helperView).setUint8(i % 8, text.charCodeAt(i));
        if (i % 8 === 7)
          this.write(__privateGet(this, _helper));
      }
      if (text.length % 8 !== 0) {
        this.write(__privateGet(this, _helper).subarray(0, text.length % 8));
      }
    }
    writeBox(box2) {
      this.offsets.set(box2, this.pos);
      if (box2.contents && !box2.children) {
        this.writeBoxHeader(box2, box2.size ?? box2.contents.byteLength + 8);
        this.write(box2.contents);
      } else {
        let startPos = this.pos;
        this.writeBoxHeader(box2, 0);
        if (box2.contents)
          this.write(box2.contents);
        if (box2.children) {
          for (let child of box2.children)
            if (child)
              this.writeBox(child);
        }
        let endPos = this.pos;
        let size = box2.size ?? endPos - startPos;
        this.seek(startPos);
        this.writeBoxHeader(box2, size);
        this.seek(endPos);
      }
    }
    writeBoxHeader(box2, size) {
      this.writeU32(box2.largeSize ? 1 : size);
      this.writeAscii(box2.type);
      if (box2.largeSize)
        this.writeU64(size);
    }
    measureBoxHeader(box2) {
      return 8 + (box2.largeSize ? 8 : 0);
    }
    patchBox(box2) {
      let endPos = this.pos;
      this.seek(this.offsets.get(box2));
      this.writeBox(box2);
      this.seek(endPos);
    }
    measureBox(box2) {
      if (box2.contents && !box2.children) {
        let headerSize = this.measureBoxHeader(box2);
        return headerSize + box2.contents.byteLength;
      } else {
        let result = this.measureBoxHeader(box2);
        if (box2.contents)
          result += box2.contents.byteLength;
        if (box2.children) {
          for (let child of box2.children)
            if (child)
              result += this.measureBox(child);
        }
        return result;
      }
    }
  };
  _helper = new WeakMap();
  _helperView = new WeakMap();
  var _target, _buffer, _bytes, _maxPos, _ensureSize, ensureSize_fn;
  var ArrayBufferTargetWriter = class extends Writer {
    constructor(target) {
      super();
      __privateAdd(this, _ensureSize);
      __privateAdd(this, _target, void 0);
      __privateAdd(this, _buffer, new ArrayBuffer(2 ** 16));
      __privateAdd(this, _bytes, new Uint8Array(__privateGet(this, _buffer)));
      __privateAdd(this, _maxPos, 0);
      __privateSet(this, _target, target);
    }
    write(data) {
      __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos + data.byteLength);
      __privateGet(this, _bytes).set(data, this.pos);
      this.pos += data.byteLength;
      __privateSet(this, _maxPos, Math.max(__privateGet(this, _maxPos), this.pos));
    }
    finalize() {
      __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos);
      __privateGet(this, _target).buffer = __privateGet(this, _buffer).slice(0, Math.max(__privateGet(this, _maxPos), this.pos));
    }
  };
  _target = new WeakMap();
  _buffer = new WeakMap();
  _bytes = new WeakMap();
  _maxPos = new WeakMap();
  _ensureSize = new WeakSet();
  ensureSize_fn = function(size) {
    let newLength = __privateGet(this, _buffer).byteLength;
    while (newLength < size)
      newLength *= 2;
    if (newLength === __privateGet(this, _buffer).byteLength)
      return;
    let newBuffer = new ArrayBuffer(newLength);
    let newBytes = new Uint8Array(newBuffer);
    newBytes.set(__privateGet(this, _bytes), 0);
    __privateSet(this, _buffer, newBuffer);
    __privateSet(this, _bytes, newBytes);
  };
  var DEFAULT_CHUNK_SIZE = 2 ** 24;
  var MAX_CHUNKS_AT_ONCE = 2;
  var _target2, _sections, _chunked, _chunkSize, _chunks, _writeDataIntoChunks, writeDataIntoChunks_fn, _insertSectionIntoChunk, insertSectionIntoChunk_fn, _createChunk, createChunk_fn, _flushChunks, flushChunks_fn;
  var StreamTargetWriter = class extends Writer {
    constructor(target) {
      super();
      __privateAdd(this, _writeDataIntoChunks);
      __privateAdd(this, _insertSectionIntoChunk);
      __privateAdd(this, _createChunk);
      __privateAdd(this, _flushChunks);
      __privateAdd(this, _target2, void 0);
      __privateAdd(this, _sections, []);
      __privateAdd(this, _chunked, void 0);
      __privateAdd(this, _chunkSize, void 0);
      /**
       * The data is divided up into fixed-size chunks, whose contents are first filled in RAM and then flushed out.
       * A chunk is flushed if all of its contents have been written.
       */
      __privateAdd(this, _chunks, []);
      __privateSet(this, _target2, target);
      __privateSet(this, _chunked, target.options?.chunked ?? false);
      __privateSet(this, _chunkSize, target.options?.chunkSize ?? DEFAULT_CHUNK_SIZE);
    }
    write(data) {
      __privateGet(this, _sections).push({
        data: data.slice(),
        start: this.pos
      });
      this.pos += data.byteLength;
    }
    flush() {
      if (__privateGet(this, _sections).length === 0)
        return;
      let chunks = [];
      let sorted = [...__privateGet(this, _sections)].sort((a, b) => a.start - b.start);
      chunks.push({
        start: sorted[0].start,
        size: sorted[0].data.byteLength
      });
      for (let i = 1; i < sorted.length; i++) {
        let lastChunk = chunks[chunks.length - 1];
        let section = sorted[i];
        if (section.start <= lastChunk.start + lastChunk.size) {
          lastChunk.size = Math.max(lastChunk.size, section.start + section.data.byteLength - lastChunk.start);
        } else {
          chunks.push({
            start: section.start,
            size: section.data.byteLength
          });
        }
      }
      for (let chunk of chunks) {
        chunk.data = new Uint8Array(chunk.size);
        for (let section of __privateGet(this, _sections)) {
          if (chunk.start <= section.start && section.start < chunk.start + chunk.size) {
            chunk.data.set(section.data, section.start - chunk.start);
          }
        }
        if (__privateGet(this, _chunked)) {
          __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, chunk.data, chunk.start);
          __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
        } else {
          __privateGet(this, _target2).options.onData?.(chunk.data, chunk.start);
        }
      }
      __privateGet(this, _sections).length = 0;
    }
    finalize() {
      if (__privateGet(this, _chunked)) {
        __privateMethod(this, _flushChunks, flushChunks_fn).call(this, true);
      }
    }
  };
  _target2 = new WeakMap();
  _sections = new WeakMap();
  _chunked = new WeakMap();
  _chunkSize = new WeakMap();
  _chunks = new WeakMap();
  _writeDataIntoChunks = new WeakSet();
  writeDataIntoChunks_fn = function(data, position) {
    let chunkIndex = __privateGet(this, _chunks).findIndex((x) => x.start <= position && position < x.start + __privateGet(this, _chunkSize));
    if (chunkIndex === -1)
      chunkIndex = __privateMethod(this, _createChunk, createChunk_fn).call(this, position);
    let chunk = __privateGet(this, _chunks)[chunkIndex];
    let relativePosition = position - chunk.start;
    let toWrite = data.subarray(0, Math.min(__privateGet(this, _chunkSize) - relativePosition, data.byteLength));
    chunk.data.set(toWrite, relativePosition);
    let section = {
      start: relativePosition,
      end: relativePosition + toWrite.byteLength
    };
    __privateMethod(this, _insertSectionIntoChunk, insertSectionIntoChunk_fn).call(this, chunk, section);
    if (chunk.written[0].start === 0 && chunk.written[0].end === __privateGet(this, _chunkSize)) {
      chunk.shouldFlush = true;
    }
    if (__privateGet(this, _chunks).length > MAX_CHUNKS_AT_ONCE) {
      for (let i = 0; i < __privateGet(this, _chunks).length - 1; i++) {
        __privateGet(this, _chunks)[i].shouldFlush = true;
      }
      __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
    }
    if (toWrite.byteLength < data.byteLength) {
      __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, data.subarray(toWrite.byteLength), position + toWrite.byteLength);
    }
  };
  _insertSectionIntoChunk = new WeakSet();
  insertSectionIntoChunk_fn = function(chunk, section) {
    let low = 0;
    let high = chunk.written.length - 1;
    let index = -1;
    while (low <= high) {
      let mid = Math.floor(low + (high - low + 1) / 2);
      if (chunk.written[mid].start <= section.start) {
        low = mid + 1;
        index = mid;
      } else {
        high = mid - 1;
      }
    }
    chunk.written.splice(index + 1, 0, section);
    if (index === -1 || chunk.written[index].end < section.start)
      index++;
    while (index < chunk.written.length - 1 && chunk.written[index].end >= chunk.written[index + 1].start) {
      chunk.written[index].end = Math.max(chunk.written[index].end, chunk.written[index + 1].end);
      chunk.written.splice(index + 1, 1);
    }
  };
  _createChunk = new WeakSet();
  createChunk_fn = function(includesPosition) {
    let start = Math.floor(includesPosition / __privateGet(this, _chunkSize)) * __privateGet(this, _chunkSize);
    let chunk = {
      start,
      data: new Uint8Array(__privateGet(this, _chunkSize)),
      written: [],
      shouldFlush: false
    };
    __privateGet(this, _chunks).push(chunk);
    __privateGet(this, _chunks).sort((a, b) => a.start - b.start);
    return __privateGet(this, _chunks).indexOf(chunk);
  };
  _flushChunks = new WeakSet();
  flushChunks_fn = function(force = false) {
    for (let i = 0; i < __privateGet(this, _chunks).length; i++) {
      let chunk = __privateGet(this, _chunks)[i];
      if (!chunk.shouldFlush && !force)
        continue;
      for (let section of chunk.written) {
        __privateGet(this, _target2).options.onData?.(
          chunk.data.subarray(section.start, section.end),
          chunk.start + section.start
        );
      }
      __privateGet(this, _chunks).splice(i--, 1);
    }
  };
  var FileSystemWritableFileStreamTargetWriter = class extends StreamTargetWriter {
    constructor(target) {
      super(new StreamTarget({
        onData: (data, position) => target.stream.write({
          type: "write",
          data,
          position
        }),
        chunked: true,
        chunkSize: target.options?.chunkSize
      }));
    }
  };

  // src/muxer.ts
  var GLOBAL_TIMESCALE = 1e3;
  var SUPPORTED_VIDEO_CODECS = ["avc", "hevc", "vp9", "av1"];
  var SUPPORTED_AUDIO_CODECS = ["aac", "opus"];
  var TIMESTAMP_OFFSET = 2082844800;
  var FIRST_TIMESTAMP_BEHAVIORS = ["strict", "offset", "cross-track-offset"];
  var _options, _writer, _ftypSize, _mdat, _videoTrack, _audioTrack, _creationTime, _finalizedChunks, _nextFragmentNumber, _videoSampleQueue, _audioSampleQueue, _finalized, _validateOptions, validateOptions_fn, _writeHeader, writeHeader_fn, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn, _prepareTracks, prepareTracks_fn, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn, _createSampleForTrack, createSampleForTrack_fn, _addSampleToTrack, addSampleToTrack_fn, _validateTimestamp, validateTimestamp_fn, _finalizeCurrentChunk, finalizeCurrentChunk_fn, _finalizeFragment, finalizeFragment_fn, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn, _ensureNotFinalized, ensureNotFinalized_fn;
  var Muxer = class {
    constructor(options) {
      __privateAdd(this, _validateOptions);
      __privateAdd(this, _writeHeader);
      __privateAdd(this, _computeMoovSizeUpperBound);
      __privateAdd(this, _prepareTracks);
      // https://wiki.multimedia.cx/index.php/MPEG-4_Audio
      __privateAdd(this, _generateMpeg4AudioSpecificConfig);
      __privateAdd(this, _createSampleForTrack);
      __privateAdd(this, _addSampleToTrack);
      __privateAdd(this, _validateTimestamp);
      __privateAdd(this, _finalizeCurrentChunk);
      __privateAdd(this, _finalizeFragment);
      __privateAdd(this, _maybeFlushStreamingTargetWriter);
      __privateAdd(this, _ensureNotFinalized);
      __privateAdd(this, _options, void 0);
      __privateAdd(this, _writer, void 0);
      __privateAdd(this, _ftypSize, void 0);
      __privateAdd(this, _mdat, void 0);
      __privateAdd(this, _videoTrack, null);
      __privateAdd(this, _audioTrack, null);
      __privateAdd(this, _creationTime, Math.floor(Date.now() / 1e3) + TIMESTAMP_OFFSET);
      __privateAdd(this, _finalizedChunks, []);
      // Fields for fragmented MP4:
      __privateAdd(this, _nextFragmentNumber, 1);
      __privateAdd(this, _videoSampleQueue, []);
      __privateAdd(this, _audioSampleQueue, []);
      __privateAdd(this, _finalized, false);
      __privateMethod(this, _validateOptions, validateOptions_fn).call(this, options);
      options.video = deepClone(options.video);
      options.audio = deepClone(options.audio);
      options.fastStart = deepClone(options.fastStart);
      this.target = options.target;
      __privateSet(this, _options, {
        firstTimestampBehavior: "strict",
        ...options
      });
      if (options.target instanceof ArrayBufferTarget) {
        __privateSet(this, _writer, new ArrayBufferTargetWriter(options.target));
      } else if (options.target instanceof StreamTarget) {
        __privateSet(this, _writer, new StreamTargetWriter(options.target));
      } else if (options.target instanceof FileSystemWritableFileStreamTarget) {
        __privateSet(this, _writer, new FileSystemWritableFileStreamTargetWriter(options.target));
      } else {
        throw new Error(`Invalid target: ${options.target}`);
      }
      __privateMethod(this, _prepareTracks, prepareTracks_fn).call(this);
      __privateMethod(this, _writeHeader, writeHeader_fn).call(this);
    }
    addVideoChunk(sample, meta, timestamp, compositionTimeOffset) {
      if (!(sample instanceof EncodedVideoChunk)) {
        throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");
      }
      if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
        throw new TypeError(
          "addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number."
        );
      }
      if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
        throw new TypeError(
          "addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number."
        );
      }
      let data = new Uint8Array(sample.byteLength);
      sample.copyTo(data);
      this.addVideoChunkRaw(
        data,
        sample.type,
        timestamp ?? sample.timestamp,
        sample.duration,
        meta,
        compositionTimeOffset
      );
    }
    addVideoChunkRaw(data, type, timestamp, duration, meta, compositionTimeOffset) {
      if (!(data instanceof Uint8Array)) {
        throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");
      }
      if (type !== "key" && type !== "delta") {
        throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");
      }
      if (!Number.isFinite(timestamp) || timestamp < 0) {
        throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");
      }
      if (!Number.isFinite(duration) || duration < 0) {
        throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");
      }
      if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
        throw new TypeError(
          "addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number."
        );
      }
      __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
      if (!__privateGet(this, _options).video)
        throw new Error("No video track declared.");
      if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _videoTrack).samples.length === __privateGet(this, _options).fastStart.expectedVideoChunks) {
        throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedVideoChunks}).`);
      }
      let videoSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _videoTrack), data, type, timestamp, duration, meta, compositionTimeOffset);
      if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _audioTrack)) {
        while (__privateGet(this, _audioSampleQueue).length > 0 && __privateGet(this, _audioSampleQueue)[0].decodeTimestamp <= videoSample.decodeTimestamp) {
          let audioSample = __privateGet(this, _audioSampleQueue).shift();
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        }
        if (videoSample.decodeTimestamp <= __privateGet(this, _audioTrack).lastDecodeTimestamp) {
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        } else {
          __privateGet(this, _videoSampleQueue).push(videoSample);
        }
      } else {
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
      }
    }
    addAudioChunk(sample, meta, timestamp) {
      if (!(sample instanceof EncodedAudioChunk)) {
        throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");
      }
      if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
        throw new TypeError(
          "addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number."
        );
      }
      let data = new Uint8Array(sample.byteLength);
      sample.copyTo(data);
      this.addAudioChunkRaw(data, sample.type, timestamp ?? sample.timestamp, sample.duration, meta);
    }
    addAudioChunkRaw(data, type, timestamp, duration, meta) {
      if (!(data instanceof Uint8Array)) {
        throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");
      }
      if (type !== "key" && type !== "delta") {
        throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");
      }
      if (!Number.isFinite(timestamp) || timestamp < 0) {
        throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");
      }
      if (!Number.isFinite(duration) || duration < 0) {
        throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");
      }
      __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
      if (!__privateGet(this, _options).audio)
        throw new Error("No audio track declared.");
      if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _audioTrack).samples.length === __privateGet(this, _options).fastStart.expectedAudioChunks) {
        throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedAudioChunks}).`);
      }
      let audioSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _audioTrack), data, type, timestamp, duration, meta);
      if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _videoTrack)) {
        while (__privateGet(this, _videoSampleQueue).length > 0 && __privateGet(this, _videoSampleQueue)[0].decodeTimestamp <= audioSample.decodeTimestamp) {
          let videoSample = __privateGet(this, _videoSampleQueue).shift();
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        }
        if (audioSample.decodeTimestamp <= __privateGet(this, _videoTrack).lastDecodeTimestamp) {
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        } else {
          __privateGet(this, _audioSampleQueue).push(audioSample);
        }
      } else {
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
      }
    }
    /** Finalizes the file, making it ready for use. Must be called after all video and audio chunks have been added. */
    finalize() {
      if (__privateGet(this, _finalized)) {
        throw new Error("Cannot finalize a muxer more than once.");
      }
      if (__privateGet(this, _options).fastStart === "fragmented") {
        for (let videoSample of __privateGet(this, _videoSampleQueue))
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        for (let audioSample of __privateGet(this, _audioSampleQueue))
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this, false);
      } else {
        if (__privateGet(this, _videoTrack))
          __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _videoTrack));
        if (__privateGet(this, _audioTrack))
          __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _audioTrack));
      }
      let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter(Boolean);
      if (__privateGet(this, _options).fastStart === "in-memory") {
        let mdatSize;
        for (let i = 0; i < 2; i++) {
          let movieBox2 = moov(tracks, __privateGet(this, _creationTime));
          let movieBoxSize = __privateGet(this, _writer).measureBox(movieBox2);
          mdatSize = __privateGet(this, _writer).measureBox(__privateGet(this, _mdat));
          let currentChunkPos = __privateGet(this, _writer).pos + movieBoxSize + mdatSize;
          for (let chunk of __privateGet(this, _finalizedChunks)) {
            chunk.offset = currentChunkPos;
            for (let { data } of chunk.samples) {
              currentChunkPos += data.byteLength;
              mdatSize += data.byteLength;
            }
          }
          if (currentChunkPos < 2 ** 32)
            break;
          if (mdatSize >= 2 ** 32)
            __privateGet(this, _mdat).largeSize = true;
        }
        let movieBox = moov(tracks, __privateGet(this, _creationTime));
        __privateGet(this, _writer).writeBox(movieBox);
        __privateGet(this, _mdat).size = mdatSize;
        __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
        for (let chunk of __privateGet(this, _finalizedChunks)) {
          for (let sample of chunk.samples) {
            __privateGet(this, _writer).write(sample.data);
            sample.data = null;
          }
        }
      } else if (__privateGet(this, _options).fastStart === "fragmented") {
        let startPos = __privateGet(this, _writer).pos;
        let mfraBox = mfra(tracks);
        __privateGet(this, _writer).writeBox(mfraBox);
        let mfraBoxSize = __privateGet(this, _writer).pos - startPos;
        __privateGet(this, _writer).seek(__privateGet(this, _writer).pos - 4);
        __privateGet(this, _writer).writeU32(mfraBoxSize);
      } else {
        let mdatPos = __privateGet(this, _writer).offsets.get(__privateGet(this, _mdat));
        let mdatSize = __privateGet(this, _writer).pos - mdatPos;
        __privateGet(this, _mdat).size = mdatSize;
        __privateGet(this, _mdat).largeSize = mdatSize >= 2 ** 32;
        __privateGet(this, _writer).patchBox(__privateGet(this, _mdat));
        let movieBox = moov(tracks, __privateGet(this, _creationTime));
        if (typeof __privateGet(this, _options).fastStart === "object") {
          __privateGet(this, _writer).seek(__privateGet(this, _ftypSize));
          __privateGet(this, _writer).writeBox(movieBox);
          let remainingBytes = mdatPos - __privateGet(this, _writer).pos;
          __privateGet(this, _writer).writeBox(free(remainingBytes));
        } else {
          __privateGet(this, _writer).writeBox(movieBox);
        }
      }
      __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
      __privateGet(this, _writer).finalize();
      __privateSet(this, _finalized, true);
    }
  };
  _options = new WeakMap();
  _writer = new WeakMap();
  _ftypSize = new WeakMap();
  _mdat = new WeakMap();
  _videoTrack = new WeakMap();
  _audioTrack = new WeakMap();
  _creationTime = new WeakMap();
  _finalizedChunks = new WeakMap();
  _nextFragmentNumber = new WeakMap();
  _videoSampleQueue = new WeakMap();
  _audioSampleQueue = new WeakMap();
  _finalized = new WeakMap();
  _validateOptions = new WeakSet();
  validateOptions_fn = function(options) {
    if (typeof options !== "object") {
      throw new TypeError("The muxer requires an options object to be passed to its constructor.");
    }
    if (!(options.target instanceof Target)) {
      throw new TypeError("The target must be provided and an instance of Target.");
    }
    if (options.video) {
      if (!SUPPORTED_VIDEO_CODECS.includes(options.video.codec)) {
        throw new TypeError(`Unsupported video codec: ${options.video.codec}`);
      }
      if (!Number.isInteger(options.video.width) || options.video.width <= 0) {
        throw new TypeError(`Invalid video width: ${options.video.width}. Must be a positive integer.`);
      }
      if (!Number.isInteger(options.video.height) || options.video.height <= 0) {
        throw new TypeError(`Invalid video height: ${options.video.height}. Must be a positive integer.`);
      }
      const videoRotation = options.video.rotation;
      if (typeof videoRotation === "number" && ![0, 90, 180, 270].includes(videoRotation)) {
        throw new TypeError(`Invalid video rotation: ${videoRotation}. Has to be 0, 90, 180 or 270.`);
      } else if (Array.isArray(videoRotation) && (videoRotation.length !== 9 || videoRotation.some((value) => typeof value !== "number"))) {
        throw new TypeError(`Invalid video transformation matrix: ${videoRotation.join()}`);
      }
      if (options.video.frameRate !== void 0 && (!Number.isInteger(options.video.frameRate) || options.video.frameRate <= 0)) {
        throw new TypeError(
          `Invalid video frame rate: ${options.video.frameRate}. Must be a positive integer.`
        );
      }
    }
    if (options.audio) {
      if (!SUPPORTED_AUDIO_CODECS.includes(options.audio.codec)) {
        throw new TypeError(`Unsupported audio codec: ${options.audio.codec}`);
      }
      if (!Number.isInteger(options.audio.numberOfChannels) || options.audio.numberOfChannels <= 0) {
        throw new TypeError(
          `Invalid number of audio channels: ${options.audio.numberOfChannels}. Must be a positive integer.`
        );
      }
      if (!Number.isInteger(options.audio.sampleRate) || options.audio.sampleRate <= 0) {
        throw new TypeError(
          `Invalid audio sample rate: ${options.audio.sampleRate}. Must be a positive integer.`
        );
      }
    }
    if (options.firstTimestampBehavior && !FIRST_TIMESTAMP_BEHAVIORS.includes(options.firstTimestampBehavior)) {
      throw new TypeError(`Invalid first timestamp behavior: ${options.firstTimestampBehavior}`);
    }
    if (typeof options.fastStart === "object") {
      if (options.video) {
        if (options.fastStart.expectedVideoChunks === void 0) {
          throw new TypeError(`'fastStart' is an object but is missing property 'expectedVideoChunks'.`);
        } else if (!Number.isInteger(options.fastStart.expectedVideoChunks) || options.fastStart.expectedVideoChunks < 0) {
          throw new TypeError(`'expectedVideoChunks' must be a non-negative integer.`);
        }
      }
      if (options.audio) {
        if (options.fastStart.expectedAudioChunks === void 0) {
          throw new TypeError(`'fastStart' is an object but is missing property 'expectedAudioChunks'.`);
        } else if (!Number.isInteger(options.fastStart.expectedAudioChunks) || options.fastStart.expectedAudioChunks < 0) {
          throw new TypeError(`'expectedAudioChunks' must be a non-negative integer.`);
        }
      }
    } else if (![false, "in-memory", "fragmented"].includes(options.fastStart)) {
      throw new TypeError(`'fastStart' option must be false, 'in-memory', 'fragmented' or an object.`);
    }
    if (options.minFragmentDuration !== void 0 && (!Number.isFinite(options.minFragmentDuration) || options.minFragmentDuration < 0)) {
      throw new TypeError(`'minFragmentDuration' must be a non-negative number.`);
    }
  };
  _writeHeader = new WeakSet();
  writeHeader_fn = function() {
    __privateGet(this, _writer).writeBox(ftyp({
      holdsAvc: __privateGet(this, _options).video?.codec === "avc",
      fragmented: __privateGet(this, _options).fastStart === "fragmented"
    }));
    __privateSet(this, _ftypSize, __privateGet(this, _writer).pos);
    if (__privateGet(this, _options).fastStart === "in-memory") {
      __privateSet(this, _mdat, mdat(false));
    } else if (__privateGet(this, _options).fastStart === "fragmented") {
    } else {
      if (typeof __privateGet(this, _options).fastStart === "object") {
        let moovSizeUpperBound = __privateMethod(this, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn).call(this);
        __privateGet(this, _writer).seek(__privateGet(this, _writer).pos + moovSizeUpperBound);
      }
      __privateSet(this, _mdat, mdat(true));
      __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
    }
    __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
  };
  _computeMoovSizeUpperBound = new WeakSet();
  computeMoovSizeUpperBound_fn = function() {
    if (typeof __privateGet(this, _options).fastStart !== "object")
      return;
    let upperBound = 0;
    let sampleCounts = [
      __privateGet(this, _options).fastStart.expectedVideoChunks,
      __privateGet(this, _options).fastStart.expectedAudioChunks
    ];
    for (let n of sampleCounts) {
      if (!n)
        continue;
      upperBound += (4 + 4) * Math.ceil(2 / 3 * n);
      upperBound += 4 * n;
      upperBound += (4 + 4 + 4) * Math.ceil(2 / 3 * n);
      upperBound += 4 * n;
      upperBound += 8 * n;
    }
    upperBound += 4096;
    return upperBound;
  };
  _prepareTracks = new WeakSet();
  prepareTracks_fn = function() {
    if (__privateGet(this, _options).video) {
      __privateSet(this, _videoTrack, {
        id: 1,
        info: {
          type: "video",
          codec: __privateGet(this, _options).video.codec,
          width: __privateGet(this, _options).video.width,
          height: __privateGet(this, _options).video.height,
          rotation: __privateGet(this, _options).video.rotation ?? 0,
          decoderConfig: null
        },
        // The fallback contains many common frame rates as factors
        timescale: __privateGet(this, _options).video.frameRate ?? 57600,
        samples: [],
        finalizedChunks: [],
        currentChunk: null,
        firstDecodeTimestamp: void 0,
        lastDecodeTimestamp: -1,
        timeToSampleTable: [],
        compositionTimeOffsetTable: [],
        lastTimescaleUnits: null,
        lastSample: null,
        compactlyCodedChunkTable: []
      });
    }
    if (__privateGet(this, _options).audio) {
      __privateSet(this, _audioTrack, {
        id: __privateGet(this, _options).video ? 2 : 1,
        info: {
          type: "audio",
          codec: __privateGet(this, _options).audio.codec,
          numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
          sampleRate: __privateGet(this, _options).audio.sampleRate,
          decoderConfig: null
        },
        timescale: __privateGet(this, _options).audio.sampleRate,
        samples: [],
        finalizedChunks: [],
        currentChunk: null,
        firstDecodeTimestamp: void 0,
        lastDecodeTimestamp: -1,
        timeToSampleTable: [],
        compositionTimeOffsetTable: [],
        lastTimescaleUnits: null,
        lastSample: null,
        compactlyCodedChunkTable: []
      });
      if (__privateGet(this, _options).audio.codec === "aac") {
        let guessedCodecPrivate = __privateMethod(this, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn).call(
          this,
          2,
          // Object type for AAC-LC, since it's the most common
          __privateGet(this, _options).audio.sampleRate,
          __privateGet(this, _options).audio.numberOfChannels
        );
        __privateGet(this, _audioTrack).info.decoderConfig = {
          codec: __privateGet(this, _options).audio.codec,
          description: guessedCodecPrivate,
          numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
          sampleRate: __privateGet(this, _options).audio.sampleRate
        };
      }
    }
  };
  _generateMpeg4AudioSpecificConfig = new WeakSet();
  generateMpeg4AudioSpecificConfig_fn = function(objectType, sampleRate, numberOfChannels) {
    let frequencyIndices = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350];
    let frequencyIndex = frequencyIndices.indexOf(sampleRate);
    let channelConfig = numberOfChannels;
    let configBits = "";
    configBits += objectType.toString(2).padStart(5, "0");
    configBits += frequencyIndex.toString(2).padStart(4, "0");
    if (frequencyIndex === 15)
      configBits += sampleRate.toString(2).padStart(24, "0");
    configBits += channelConfig.toString(2).padStart(4, "0");
    let paddingLength = Math.ceil(configBits.length / 8) * 8;
    configBits = configBits.padEnd(paddingLength, "0");
    let configBytes = new Uint8Array(configBits.length / 8);
    for (let i = 0; i < configBits.length; i += 8) {
      configBytes[i / 8] = parseInt(configBits.slice(i, i + 8), 2);
    }
    return configBytes;
  };
  _createSampleForTrack = new WeakSet();
  createSampleForTrack_fn = function(track, data, type, timestamp, duration, meta, compositionTimeOffset) {
    let presentationTimestampInSeconds = timestamp / 1e6;
    let decodeTimestampInSeconds = (timestamp - (compositionTimeOffset ?? 0)) / 1e6;
    let durationInSeconds = duration / 1e6;
    let adjusted = __privateMethod(this, _validateTimestamp, validateTimestamp_fn).call(this, presentationTimestampInSeconds, decodeTimestampInSeconds, track);
    presentationTimestampInSeconds = adjusted.presentationTimestamp;
    decodeTimestampInSeconds = adjusted.decodeTimestamp;
    if (meta?.decoderConfig) {
      if (track.info.decoderConfig === null) {
        track.info.decoderConfig = meta.decoderConfig;
      } else {
        Object.assign(track.info.decoderConfig, meta.decoderConfig);
      }
    }
    let sample = {
      presentationTimestamp: presentationTimestampInSeconds,
      decodeTimestamp: decodeTimestampInSeconds,
      duration: durationInSeconds,
      data,
      size: data.byteLength,
      type,
      // Will be refined once the next sample comes in
      timescaleUnitsToNextSample: intoTimescale(durationInSeconds, track.timescale)
    };
    return sample;
  };
  _addSampleToTrack = new WeakSet();
  addSampleToTrack_fn = function(track, sample) {
    if (__privateGet(this, _options).fastStart !== "fragmented") {
      track.samples.push(sample);
    }
    const sampleCompositionTimeOffset = intoTimescale(sample.presentationTimestamp - sample.decodeTimestamp, track.timescale);
    if (track.lastTimescaleUnits !== null) {
      let timescaleUnits = intoTimescale(sample.decodeTimestamp, track.timescale, false);
      let delta = Math.round(timescaleUnits - track.lastTimescaleUnits);
      track.lastTimescaleUnits += delta;
      track.lastSample.timescaleUnitsToNextSample = delta;
      if (__privateGet(this, _options).fastStart !== "fragmented") {
        let lastTableEntry = last(track.timeToSampleTable);
        if (lastTableEntry.sampleCount === 1) {
          lastTableEntry.sampleDelta = delta;
          lastTableEntry.sampleCount++;
        } else if (lastTableEntry.sampleDelta === delta) {
          lastTableEntry.sampleCount++;
        } else {
          lastTableEntry.sampleCount--;
          track.timeToSampleTable.push({
            sampleCount: 2,
            sampleDelta: delta
          });
        }
        const lastCompositionTimeOffsetTableEntry = last(track.compositionTimeOffsetTable);
        if (lastCompositionTimeOffsetTableEntry.sampleCompositionTimeOffset === sampleCompositionTimeOffset) {
          lastCompositionTimeOffsetTableEntry.sampleCount++;
        } else {
          track.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset
          });
        }
      }
    } else {
      track.lastTimescaleUnits = 0;
      if (__privateGet(this, _options).fastStart !== "fragmented") {
        track.timeToSampleTable.push({
          sampleCount: 1,
          sampleDelta: intoTimescale(sample.duration, track.timescale)
        });
        track.compositionTimeOffsetTable.push({
          sampleCount: 1,
          sampleCompositionTimeOffset
        });
      }
    }
    track.lastSample = sample;
    let beginNewChunk = false;
    if (!track.currentChunk) {
      beginNewChunk = true;
    } else {
      let currentChunkDuration = sample.presentationTimestamp - track.currentChunk.startTimestamp;
      if (__privateGet(this, _options).fastStart === "fragmented") {
        let mostImportantTrack = __privateGet(this, _videoTrack) ?? __privateGet(this, _audioTrack);
        const chunkDuration = __privateGet(this, _options).minFragmentDuration ?? 1;
        if (track === mostImportantTrack && sample.type === "key" && currentChunkDuration >= chunkDuration) {
          beginNewChunk = true;
          __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this);
        }
      } else {
        beginNewChunk = currentChunkDuration >= 0.5;
      }
    }
    if (beginNewChunk) {
      if (track.currentChunk) {
        __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, track);
      }
      track.currentChunk = {
        startTimestamp: sample.presentationTimestamp,
        samples: []
      };
    }
    track.currentChunk.samples.push(sample);
  };
  _validateTimestamp = new WeakSet();
  validateTimestamp_fn = function(presentationTimestamp, decodeTimestamp, track) {
    const strictTimestampBehavior = __privateGet(this, _options).firstTimestampBehavior === "strict";
    const noLastDecodeTimestamp = track.lastDecodeTimestamp === -1;
    const timestampNonZero = decodeTimestamp !== 0;
    if (strictTimestampBehavior && noLastDecodeTimestamp && timestampNonZero) {
      throw new Error(
        `The first chunk for your media track must have a timestamp of 0 (received DTS=${decodeTimestamp}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`
      );
    } else if (__privateGet(this, _options).firstTimestampBehavior === "offset" || __privateGet(this, _options).firstTimestampBehavior === "cross-track-offset") {
      if (track.firstDecodeTimestamp === void 0) {
        track.firstDecodeTimestamp = decodeTimestamp;
      }
      let baseDecodeTimestamp;
      if (__privateGet(this, _options).firstTimestampBehavior === "offset") {
        baseDecodeTimestamp = track.firstDecodeTimestamp;
      } else {
        baseDecodeTimestamp = Math.min(
          __privateGet(this, _videoTrack)?.firstDecodeTimestamp ?? Infinity,
          __privateGet(this, _audioTrack)?.firstDecodeTimestamp ?? Infinity
        );
      }
      decodeTimestamp -= baseDecodeTimestamp;
      presentationTimestamp -= baseDecodeTimestamp;
    }
    if (decodeTimestamp < track.lastDecodeTimestamp) {
      throw new Error(
        `Timestamps must be monotonically increasing (DTS went from ${track.lastDecodeTimestamp * 1e6} to ${decodeTimestamp * 1e6}).`
      );
    }
    track.lastDecodeTimestamp = decodeTimestamp;
    return { presentationTimestamp, decodeTimestamp };
  };
  _finalizeCurrentChunk = new WeakSet();
  finalizeCurrentChunk_fn = function(track) {
    if (__privateGet(this, _options).fastStart === "fragmented") {
      throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");
    }
    if (!track.currentChunk)
      return;
    track.finalizedChunks.push(track.currentChunk);
    __privateGet(this, _finalizedChunks).push(track.currentChunk);
    if (track.compactlyCodedChunkTable.length === 0 || last(track.compactlyCodedChunkTable).samplesPerChunk !== track.currentChunk.samples.length) {
      track.compactlyCodedChunkTable.push({
        firstChunk: track.finalizedChunks.length,
        // 1-indexed
        samplesPerChunk: track.currentChunk.samples.length
      });
    }
    if (__privateGet(this, _options).fastStart === "in-memory") {
      track.currentChunk.offset = 0;
      return;
    }
    track.currentChunk.offset = __privateGet(this, _writer).pos;
    for (let sample of track.currentChunk.samples) {
      __privateGet(this, _writer).write(sample.data);
      sample.data = null;
    }
    __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
  };
  _finalizeFragment = new WeakSet();
  finalizeFragment_fn = function(flushStreamingWriter = true) {
    if (__privateGet(this, _options).fastStart !== "fragmented") {
      throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");
    }
    let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter((track) => track && track.currentChunk);
    if (tracks.length === 0)
      return;
    let fragmentNumber = __privateWrapper(this, _nextFragmentNumber)._++;
    if (fragmentNumber === 1) {
      let movieBox = moov(tracks, __privateGet(this, _creationTime), true);
      __privateGet(this, _writer).writeBox(movieBox);
    }
    let moofOffset = __privateGet(this, _writer).pos;
    let moofBox = moof(fragmentNumber, tracks);
    __privateGet(this, _writer).writeBox(moofBox);
    {
      let mdatBox = mdat(false);
      let totalTrackSampleSize = 0;
      for (let track of tracks) {
        for (let sample of track.currentChunk.samples) {
          totalTrackSampleSize += sample.size;
        }
      }
      let mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
      if (mdatSize >= 2 ** 32) {
        mdatBox.largeSize = true;
        mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
      }
      mdatBox.size = mdatSize;
      __privateGet(this, _writer).writeBox(mdatBox);
    }
    for (let track of tracks) {
      track.currentChunk.offset = __privateGet(this, _writer).pos;
      track.currentChunk.moofOffset = moofOffset;
      for (let sample of track.currentChunk.samples) {
        __privateGet(this, _writer).write(sample.data);
        sample.data = null;
      }
    }
    let endPos = __privateGet(this, _writer).pos;
    __privateGet(this, _writer).seek(__privateGet(this, _writer).offsets.get(moofBox));
    let newMoofBox = moof(fragmentNumber, tracks);
    __privateGet(this, _writer).writeBox(newMoofBox);
    __privateGet(this, _writer).seek(endPos);
    for (let track of tracks) {
      track.finalizedChunks.push(track.currentChunk);
      __privateGet(this, _finalizedChunks).push(track.currentChunk);
      track.currentChunk = null;
    }
    if (flushStreamingWriter) {
      __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
    }
  };
  _maybeFlushStreamingTargetWriter = new WeakSet();
  maybeFlushStreamingTargetWriter_fn = function() {
    if (__privateGet(this, _writer) instanceof StreamTargetWriter) {
      __privateGet(this, _writer).flush();
    }
  };
  _ensureNotFinalized = new WeakSet();
  ensureNotFinalized_fn = function() {
    if (__privateGet(this, _finalized)) {
      throw new Error("Cannot add new video or audio chunks after the file has been finalized.");
    }
  };
  return __toCommonJS(src_exports);
})();
if (typeof module === "object" && typeof module.exports === "object") Object.assign(module.exports, Mp4Muxer)

/*
MIT License

Copyright (c) 2023 Vanilagy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
;
// The same score and renderAt() drive preview, stills, MP4 and SRT.
const DongpoMovie=(()=>{
const theme=["assets/86007a7d37803956ead6.mp3", "assets/613dfdc23bf38b43d78c.mp3", "assets/baba094ead302dfc13ee.mp3", "assets/a1dbff33d76527b5e998.mp3", "assets/14eab3f19df8dff49081.mp3", "assets/6a57b95efe30bccf7391.mp3", "assets/37ca8977c652c5c6d634.mp3", "assets/b03b4411ab84213ffb83.mp3"],cue=[[1.36, 4.785, 8.384, 11.558, 15.275, 18.773], [1.36, 4.712, 8.659, 11.736, 15.162, 18.827, 22.586, 26.273], [1.42, 5.53, 8.59, 12.13, 16.09, 18.43, 21.85, 24.56, 27.22, 31.42, 33.2, 34.87, 37.66, 39.83, 44.73, 46.79, 49.82, 53.5, 55.76], [1.44, 4.14, 5.96, 9.31, 11.12, 12.56, 15.81, 17.79, 19.43, 22.69, 25.28, 29.28, 32.45, 35.19, 38.47, 40.35, 41.47, 45.61, 47.73, 50.95, 54.54, 57.4], [1.38, 4.86, 9.57, 13.86], [1.36, 5.484, 9.453, 13.099], [1.36, 4.975, 9.315, 13.357], [1.36, 5.105, 9.518, 14.004, 18.532, 22.147, 25.836, 29.772]],lengths=[24.855, 32.127, 61.55, 63.529, 20.776, 19.392, 19.302, 37.094]
const cast=[1,12,7,0,2,2,3,4,8,16,2,null,null,2,null,null,8,null,15,17,7,null,4,null,5,2,2,11,null,null,null]
const el=n=>document.getElementById('cin'+n)
const limit=t=>Math.max(0,Math.min(1,t)),ease=x=>(x=limit(x),x*x*(3-2*x)),mix=(a,b,f)=>a+(b-a)*f
const titles=['春市旧梦','雪泥鸿爪','千里共月','江流千古','橙黄橘绿','四时皆春','竹径归家','云开海阔']
const red='#993e29',ink='#233d38',paper='#f4ecda'
const image=async src=>{const im=new Image();im.src=src;await im.decode();return im}
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const urlOf=k=>getComputedStyle(document.documentElement).getPropertyValue('--'+k).trim().slice(4,-1).replace(/^["']|["']$/g,'')
const point=n=>[sites[n][0],-my(sites[n][1])]
const first=v=>stages[v].start
const poemText=v=>works[films[v].work][6].replaceAll('|','').match(/[^，。？！；]+[，。？！；]?/g)
function arrange(scope='all',role='f'){
 const list=[],sub=[],music=[]
 let t=0
 const add=(kind,v,j,len,lead=0,source=null,body=[])=>{
  const x={kind,v,j,len,lead,source,body,start:t,end:t+len}
  list.push(x)
  body.forEach(([s,text],k)=>sub.push({start:t+lead+s,end:t+lead+(body[k+1]?.[0]??(len-lead-.45)),text}))
  t+=len
 }
 function poem(v,j){
  const text=poemText(v)
  add('poem',v,j,lengths[v]+3.4,2.8,theme[v],cue[v].map((s,k)=>[s,text[k]]))
 }
 const prologue=scope==='all'||scope==='intro'
 if(prologue){
  const words=poemText(3)
  add('opening',3,14,7.78,0,media.p05.url,cue[3].slice(0,3).map((c,k)=>[c-1.1,words[k]]))
 }
 for(const [v,st] of stages.entries()){
  if(scope==='p'+v){poem(v,works[films[v].work][3]);continue}
  if(scope!=='all'&&scope!=='c'+v&&scope!=='sample'&&!(scope==='intro'&&v===0))continue
  if(scope==='sample'&&v!==3)continue
  const start=t
  if(prologue&&v===0){
   add('chapter',0,0,6.05,0,track('s14',role).url,[[.2,'苏轼是怎样成了苏东坡的？']])
   sub.at(-1).end=start+3.22
  }else add('chapter',v,first(v),4.25)
  const route=scope==='intro'?[0]:scope==='sample'?[13,14,15]:st.indices
  for(const j of route){
   const m=track(sid(j),role)
   add('place',v,j,m.duration+1.75,.86,m.url,captionSegments(j,role))
   if(scope!=='intro'&&works[films[v].work][3]===j)poem(v,j)
  }
  music.push({start:v===0?0:start,end:t,v})
 }
 if(scope==='all'){add('ending',7,30,8.6);music.at(-1).end=t}
 if(!list.length)throw Error('请选择一个章节')
 return {scope,role,list,sub,music,total:t}
}
function srt(score){
 const fmt=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
 return score.sub.map(({start,end,text},k)=>`${k+1}\n${fmt(start)} --> ${fmt(end)}\n${text}\n`).join('\n')
}
let resources
async function assets(){
 if(resources)return resources
 const geo=sheet(5000,4300),g=geo.getContext('2d')
 const [relief,portraits,more,...art]=await Promise.all([image($('#base image').getAttribute('href')),image(urlOf('people')),image(urlOf('more')),...[0,1,2,3].map(n=>image(urlOf('city'+n))),...films.map(x=>image(x.poster))])
 await Promise.all([document.fonts.load('64px Brush','东坡童丱東祐'),document.fonts.load('32px Song')])
 g.setTransform(100,0,0,100,-8800,5300)
 g.fillStyle='#b1d1ce';g.fillRect(88,-53,50,43)
 const path=cls=>new Path2D($('#base .'+cls).getAttribute('d'))
 g.fillStyle='#f1e7cf';g.fill(path('land0'))
 g.globalCompositeOperation='multiply';g.globalAlpha=.92
 g.drawImage(relief,67.5,-56.25,78.75,56.25)
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#a6c9c4';g.fill(path('lakes0'))
 for(const [j,width] of [.057,.036,.02].entries()){g.lineWidth=width;g.strokeStyle='#709996';g.stroke(path('rivers10'+j))}


 resources={geo,portraits,more,city:art.slice(0,4),poster:art.slice(4)}
 return resources
}
function renderer(canvas,score){
 const tall=canvas.height>canvas.width,W=tall?1080:1920,H=tall?1920:1080
 const ctx=canvas.getContext('2d',{alpha:false}),ratio=canvas.width/W
 let res,frame=null,active=-1,clock=250,painted=-1,init,abort=false
 const ctxSave=(alpha,fn)=>{if(alpha<=0)return;ctx.save();ctx.globalAlpha*=limit(alpha);fn();ctx.restore()}
 function rect(color,x=0,y=0,w=W,h=H){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function gradient(x,y,x1,y1,...colors){let g=ctx.createLinearGradient(x,y,x1,y1);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
 function write(s,x,y,size,color=ink,family='Song',spacing=3,align='left'){
  ctx.font=`${size}px ${family}, serif`;ctx.fillStyle=color;ctx.textAlign=align;ctx.letterSpacing=spacing+'px';ctx.textBaseline='middle';ctx.fillText(s,x,y)
 }
 function stamp(s,x,y){
  ctx.fillStyle=red;ctx.beginPath();ctx.roundRect(x,y,49,88,7);ctx.fill()
  Array.from(s).forEach((c,k)=>write(c,x+25,y+25+k*37,34,paper,'Brush',0,'center'))
 }
 function mist(t,strength=1){
  ctxSave(strength,()=>{
   for(let k=0;k<7;k++){
    const x=((k*429+t*(14+3*k))%2760)-370,y=610+132*Math.sin(k*11+t*.16)
    const g=ctx.createRadialGradient(0,0,0,0,0,485)
    g.addColorStop(0,'#fff9e953');g.addColorStop(1,'#ffface00')
    ctx.save();ctx.translate(x,y);ctx.scale(1,.17+.08*Math.cos(k));rect(g,-490,-490,980,980);ctx.restore()
   }
  })
 }
 function birds(t,v){
  ctx.save();ctx.strokeStyle='#233f3db0';ctx.lineWidth=2.3;ctx.lineCap='round'
  for(let k=0;k<6;k++){
   let x=W-150-t*29+k*42,y=226+Math.sin(k*2.6)*35+12*Math.sin(.64*t+k)
   let f=Math.sin(t*4.15-k*1.4),z=8+6*Math.sin(k*3.47+v)
   ctx.beginPath();ctx.moveTo(x-1.3*z,y-z*f);ctx.quadraticCurveTo(x-.3*z,y-7,x,y);ctx.quadraticCurveTo(x+.5*z,y-6,x+z,y-z*f);ctx.stroke()
  }ctx.restore()
 }
 function geoScene(j,s,all=false){
  const prev=stops[Math.max(0,j-1)][2],dest=stops[j][2],[x,y]=point(prev),[a,b]=point(dest)
  const dx=a-x,dy=b-y,u=ease((s-.35)/4.9),z=ease(s/8)
  const sc=tall?(all?37+s*.52:Math.min(180,745/(.1+Math.abs(dx)),510/(.1+Math.abs(dy)))*(1+.08*z)):all?34+1.4*s:Math.min(131,945/(.1+Math.abs(dx)),515/(.1+Math.abs(dy)))*(1+.32*z)
  const ox=tall?540-(all?111.6:x+dx*(.5+.055*z))*sc:all?1030-112.3*sc:1285-(x+dx*(.5+.44*z))*sc
  const oy=tall?(all?1060+30.9*sc:916-(y+dy*(.5+.055*z))*sc):all?490+30.8*sc:465-(y+dy*(.5+.44*z))*sc
  ctx.drawImage(res.geo,ox+88*sc,oy-53*sc,50*sc,43*sc)
  if(tall)wash(all?680:520,all?1500:1280)
  else{
  rect(gradient(0,0,990,0,'#f8efdd','#f9f0dfe8','#fbf2e100'))
  rect(gradient(0,685,0,H,'#f6edd900','#f6edd9dc','#f6edd9'))
  }
  const pt=n=>{let [lng,lat]=point(n);return [ox+sc*lng,oy+sc*lat]}
  function line(p,q,f,clr,w){
   const [x0,y0]=pt(p),[x1,y1]=pt(q),mx=(x0+x1)/2+(y1-y0)*.126,my=(y0+y1)/2-(x1-x0)*.126
   const cx=mix(x0,mx,f),cy=mix(y0,my,f),xx=mix(cx,mix(mx,x1,f),f),yy=mix(cy,mix(my,y1,f),f)
   ctx.strokeStyle=clr;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(cx,cy,xx,yy);ctx.stroke()
   return [xx,yy]
  }
  if(all){
   for(const leg of legs)line(leg.from,leg.to,ease(s*9-leg.j+1),tones[leg.stage]+'b5',2.9)
  }else{
   line(prev,dest,u,'#fff9e0b5',10)
   const [ex,ey]=line(prev,dest,u,red,5)
   ctx.strokeStyle='#ad3c2888';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ex,ey,16+5*Math.sin(s*3),0,2*Math.PI);ctx.stroke()
  }
  for(const name of new Set(all?['眉山','汴京','黄州','惠州','儋州','常州']:[prev,dest])){
   const [X,Y]=pt(name),c=name===dest||all?red:ink,r=all?7:11
   ctx.beginPath();ctx.arc(X,Y,r,0,2*Math.PI);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=paper;ctx.lineWidth=4;ctx.stroke()
   ctxSave(1,()=>{ctx.shadowColor='#fff8e0';ctx.shadowBlur=5;write(name,X,Y+(tall?(Y>(all?1060:916)?56:-56):(Y>540?44:-43)),tall?(all?36:44):all?25:34,c,'Song',4,'center')})
  }
 }
 // The portrait composition keeps the route clear between the title and subtitles.
 function wash(top,bottom){
  rect(gradient(0,top-185,0,top+145,paper,'#f4ecdae0','#f4ecda00'),0,0,W,top+145)
  rect(gradient(0,bottom-130,0,bottom+197,'#f4ecda00','#f4ecdae0',paper),0,bottom-130,W,H-bottom+130)
 }
 function centered(text,y,size,color=ink,font='Song',spacing=3){
  const fit=Math.min(size,906/Array.from(text).length-spacing)
  write(text,W/2,y,fit,color,font,spacing,'center')
 }
 function caption(line){
  if(line.length<=16)return centered(line,1615,52)
  const mid=Math.ceil(line.length/2)
  let cut=mid,best=Infinity
  for(let j=4;j<=line.length-4;j++){
   const cost=Math.abs(j-mid)+(/[，。？！、；]/.test(line[j-1])?0:line[j]==='由'?8:20)
   if(cost<best){cut=j;best=cost}
  }
  while(/[，。？！、；”》]/.test(line[cut]))cut++
  centered(line.slice(0,cut),1577,52)
  centered(line.slice(cut),1655,52)
 }
 function cityScene(j,s){
  const n=cities.indexOf(stops[j][2]),g=Math.floor(n/6),slot=n%6,im=res.city[g],w=im.width/2,h=im.height/(g===3?2:3)
  if(tall){
   const dw=1750+7*s,dh=dw*h/w
   ctx.drawImage(im,slot%2*w+3,Math.floor(slot/2)*h+3,w-6,h-6,540-dw/2+48*Math.sin(s*.12),914-dh/2,dw,dh)
   wash(545,1250)
   ctx.save();ctx.translate(0,347);mist(s,.8);ctx.translate(0,104);birds(s,stops[j][0]);ctx.restore()
   return
  }
  rect(paper);const width=1710+s*8,height=width*h/w
  ctx.globalCompositeOperation='multiply'
  ctx.drawImage(im,slot%2*w+3,Math.floor(slot/2)*h+3,w-6,h-6,1180-width*.5+30*Math.sin(.115*s),500-height*.5,width,height)
  ctx.globalCompositeOperation='source-over'
  rect(gradient(0,0,1100,0,'#f4ecda','#f4ecdae9','#f4ecda50','#f4ecda00'))
  rect(gradient(0,0,0,196,'#f4ecda','#f4ecda00'))
  rect(gradient(0,740,0,H,'#f4ecda00','#f4ecdaec',paper))
  mist(s,.78);birds(s,stops[j][0])
  // Thin ripples and drifting seed husks in the foreground.
  ctxSave(.4,()=>{
   ctx.strokeStyle='#fff6dd';ctx.lineWidth=1.6
   for(let k=0;k<23;k++){
    let x=900+(k*131+17*s)%1080,y=704+79*Math.sin(k*17+s*.09)
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+52,y+Math.sin(k+s)*3,x+80*Math.cos(k),y);ctx.stroke()
   }
   for(let k=0;k<45;k++){
    const a=s*.55+k*13.4
    ctx.fillStyle=k%2?'#f0cf82':'#ffefd0'
    ctx.beginPath();ctx.ellipse(560+(k*137+s*12)%1380,100+(k*193+s*16)%770,2+1.5*Math.sin(a),1.7,a,0,Math.PI*2);ctx.fill()
   }
  })
 }
 function place(x,s){
  const {j,v,body}=x,[,year,name,event]=stops[j],r=ease((s-4.8)/3.5)
  if(tall)rect(paper)
  if(r<1)geoScene(j,s)
  if(r>0)ctxSave(r,()=>cityScene(j,s))
  ctxSave(ease(s/.78),()=>{
   if(tall){
    centered('第'+pad(j+1)+'站　·　'+year+' 年',165,39,red)
    centered(name,327+28*(1-ease(s/2)),164,ink,'Brush',15)
    rect(red,497,437,86,4)
    centered(event,516,52)
    const k=cast[j]
    if(k!=null)ctxSave(ease((s-6)/1.5)*ease((x.len-s-1)/1.35),()=>{
     const im=k>=12?res.more:res.portraits,cols=k>=12?3:4,w=im.width/cols,h=im.height/(k>=12?2:3),n=k%12
     const left=540-(164+Math.max(people[k][0].length*59,people[k][1].length*36))/2
     ctx.save();ctx.beginPath();ctx.arc(left+66,1397,66,0,Math.PI*2);ctx.clip()
     ctx.drawImage(im,n%cols*w,Math.floor(n/cols)*h,w,h,left,1331,132,132);ctx.restore()
     write(people[k][0],left+164,1364,56,ink,'Brush')
     write(people[k][1],left+164,1430,33,'#685642')
    })
    return
   }
   const L=146-30*(1-ease(s/2.25))
   write('第'+pad(j+1)+'站    /    '+year+' 年',L,243,30,red,'Song',4)
   write(name,L-12,373,163,ink,'Brush',11)
   rect(red,L,486,74,3)
   write(event,L,553,event.length>10?35:42,ink,'Song',3)
   const k=cast[j]
   if(k!=null)ctxSave(ease((s-6)/1.5)*ease((x.len-s-1)/1.35),()=>{
    const im=k>=12?res.more:res.portraits,cols=k>=12?3:4,w=im.width/cols,h=im.height/(k>=12?2:3),n=k%12
    ctx.save();ctx.beginPath();ctx.arc(L+63,714,62,0,Math.PI*2);ctx.clip();ctx.drawImage(im,n%cols*w,Math.floor(n/cols)*h,w,h,L,651,126,126);ctx.restore()
    write(people[k][0],L+154,693,45,ink,'Brush')
    write(people[k][1],L+154,749,26,'#6a5d4b')
   })
  })
  const c=body.findLastIndex(a=>a[0]<=s-x.lead)
  if(c>=0)ctxSave(ease((s-x.lead-body[c][0])/.18)*ease((x.len-s-.53)/.4),()=>{
   if(tall)return caption(body[c][1])
   write(body[c][1],960,939,45,'#233634','Song',4,'center')
  })
 }
 function card(x,s){
  const {v,kind}=x
  if(tall){
   rect(paper)
   if(kind==='ending'){
    geoScene(30,s,true)
    centered('一一〇一年 · 常州',189,42,red)
    centered('问汝平生功业',352,109,ink,'Brush',6)
    centered('黄州  惠州  儋州',492,109,ink,'Brush',6)
    centered('苏轼《自题金山画像》',1654,40)
   }else{
    const im=res.poster[v],w=2180+120*ease(s/x.len),h=w*im.height/im.width
    ctx.drawImage(im,(W-w)/2,1060-h/2,w,h)
    wash(685,1480)
    ctx.save();ctx.translate(0,449);mist(s,.78);birds(s,v);ctx.restore()
    ctxSave(ease(s/.85),()=>{
     centered('第'+('一二三四五六七八'[v])+'幕    '+periods[v][1],226,43,red)
     centered(periods[v][0],409,153,ink,'Brush',9)
     stamp('行記',889,357)
     centered(titles[v],591,56,ink,'Song',10)
    })
   }
   return
  }
  if(kind==='ending'){
   geoScene(30,s,true)
   rect(gradient(0,0,1150,0,paper,'#f4ecdae0','#f4ecda00'))
   write('一一〇一年 · 常州',120,300,32,red)
   write('问汝平生功业',107,436,91,ink,'Brush')
   write('黄州  惠州  儋州',107,562,91,ink,'Brush')
   write('苏轼《自题金山画像》',123,702,27,ink)
   return
  }
  const open=kind==='opening',im=res.poster[open?3:v]
  const f=1.07+.045*ease(s/x.len)
  ctx.drawImage(im,W*(1-f)*.5,H*(1-f)*.48,W*f,H*f)
  rect(gradient(0,0,1230,0,'#f4eddce8','#f6efddb5','#f7efdc00'))
  mist(s,.76);birds(s,v)
  ctxSave(ease(s/.85),()=>{
   const a=128,b=397
   write(open?'北宋    1037 — 1101':'第'+('一二三四五六七八'[v])+'幕    '+periods[v][1],a,b-140,32,red,'Song',8)
   write(open?'东坡行记':periods[v][0],a-8,b,143,ink,'Brush',12)
   stamp(open?'東坡':'行記',a+630,b-61)
   rect(red,a,b+110,82,3)
   write(open?'一生行迹，八幕诗心':titles[v],a,b+183,40,ink,'Song',10)
  })
 }


 function release(){
  if(frame){frame.remove();frame=null}
  active=-1;init=null;painted=-1
 }
 function bind(v){
  if(active===v)return init
  release();active=v
  const fr=document.createElement('iframe');frame=fr
  fr.setAttribute('aria-hidden','true');fr.tabIndex=-1
  fr.style.cssText=`pointer-events:none;position:fixed;left:-10000px;top:0;width:${Math.min(canvas.width,1920)}px;height:${Math.min(canvas.height,H)}px;border:none`
  // Execute one animation callback per encoded frame. No recording, autoplay or network.
  const boot='<script>window.requestAnimationFrame=fn=>{window.paintNext=fn;return 1};window.cancelAnimationFrame=()=>{};<\/script>'
  // Preserve the original scene's CSS proportions. The movie has its own pixel budget.
  const scale=Math.max(1,canvas.width/1920)
  init=(async()=>{
  const page=films[v].page||await scenePage(films[v])
  if(fr!==frame)return
  fr.srcdoc=page.replace('<head>','<head>'+boot).replace(
    /\.setPixelRatio\(Math\.min\([^;{}]{1,106}?\)\)(?=,[$\w]+\.setSize\()/,
    '.setPixelRatio('+scale+')')

  document.body.append(fr)
   for(let n=0;n<450;n++){
    if(fr!==frame)return
    let doc=fr.contentDocument
    if(doc?.body?.classList.contains('ready')&&fr.contentWindow.paintNext){
     const track=doc.querySelector('audio'),range=doc.getElementById('range')
     range.value=0;range.dispatchEvent(new Event('input'))
     fr.time=0
     Object.defineProperties(track,{currentTime:{get:()=>fr.time},paused:{get:()=>false}})
     clock=250;painted=-1
     return
    }
    await new Promise(r=>setTimeout(r,25))
   }
   throw Error('无法渲染'+films[v].title+'，请检查 WebGL 2')
  })()
  return init
 }
 function vertical(str,x,y,sz,c){
  for(const letter of str){write(letter,x,y,sz,c,'Brush',0,'center');y+=sz*1.13}
 }
 function coldOpen(s){
  // Move from a close view of the boat to the river and the cliffs.
  const stage=sceneBuffer(s+1.1,s)
  const zoom=1+.42*(1-ease(s/7.85))
  ctx.drawImage(stage,-W*.44*(zoom-1),-H*.68*(zoom-1),W*zoom,H*zoom)
  rect(gradient(0,0,792,0,'#fff3dabe','#fff3da00'))
  const lines=['大江东去','浪淘尽','千古风流人物']
  const starts=[.06,3.04,4.86]
  const opacity=1-ease((s-6.99)/.65)
  ctxSave(opacity,()=>{
   for(let k=0;k<3;k++){
    const x=tall?362-k*122:510-k*154
    for(const [j,c] of Array.from(lines[k]).entries()){
     const q=ease((s-starts[k]-j*.105)/.35)
     ctxSave(q,()=>{
      ctx.shadowBlur=ratio*8;ctx.shadowColor='#fff2d2'
      write(c,x+10*(1-q),(tall?215+k*38+j*107:148+k*43+j*129)+21*(1-q),(tall?97:118)+12*(1-q),'#142d29','Brush',0,'center')
     })
    }
   }
   ctxSave(ease((s-1.1)/.62),()=>stamp('東坡',tall?337:478,tall?655:644))
  })
 }
 function rewind(s){
  const [a,b]=point('黄州'),[m,n]=point('眉山')
  const u=ease((s-.42)/3.95),z=ease(s/6.05)
  const scale=tall?53+11*z:76+18*z
  const x=tall?540-mix(a,m,.25+u*.64)*scale:1340-mix(a,m,.36+u*.5)*scale,y=(tall?1055:510)-mix(b,n,u)*scale
  ctx.drawImage(res.geo,x+88*scale,y-53*scale,50*scale,43*scale)
  if(tall)wash(634,1490)
  else rect(gradient(0,0,1150,0,'#f8efdd','#f8efdded','#f8efdd00'))
  if(!tall)rect(gradient(0,750,0,H,'#f8efdd00','#f8efdda8'))
  // Retrace the actual stops to avoid implying a direct journey.
  for(let i=14;i>=0;i--){
   const [lng,lat]=point(stops[i][2])
   const X=x+lng*scale,Y=y+lat*scale
   if(i){
    const [px,py]=point(stops[i-1][2])
    const f=limit(u*14-(14-i))
    const bx=x+px*scale,by=y+py*scale
    const cx=(X+bx)/2+(by-Y)*.12,cy=(Y+by)/2-(bx-X)*.12
    const ex=mix(X,cx,f),ey=mix(Y,cy,f)
    ctx.strokeStyle='#a2472f99';ctx.lineWidth=3
    ctx.beginPath();ctx.moveTo(X,Y);ctx.quadraticCurveTo(ex,ey,mix(ex,mix(cx,bx,f),f),mix(ey,mix(cy,by,f),f));ctx.stroke()
   }
   if(i===14||!i)ctxSave(i?1-ease((s-2.25)/1.5):ease((s-3.15)/1),()=>{
    ctx.fillStyle=red;ctx.beginPath();ctx.arc(X,Y,10,0,Math.PI*2);ctx.fill()
    ctx.strokeStyle=red;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(X,Y,19+5*Math.sin(s*3),0,Math.PI*2);ctx.stroke()
    ctx.shadowBlur=8;ctx.shadowColor=paper
    write(stops[i][2],X,Y+61,46,ink,'Brush',3,'center')
    write(i?'1082':'1037',X,Y+115,26,red,'Song',3,'center')
   })
  }
  const title=ease((s-3.12)/.65)
  if(tall){
   ctxSave(1-title,()=>{
    centered('苏轼',208,145,ink,'Brush')
    ctxSave(ease((s-.54)/.54),()=>centered('是怎样成了',378,59))
    ctxSave(ease((s-1.45)/.63),()=>centered('苏东坡的？',538,128,red,'Brush'))
   })
   ctxSave(title,()=>{
    centered('北宋　1037 — 1101',205,40,red)
    centered('东坡行记',405,164,ink,'Brush',10)
    stamp('行記',903,358)
    centered('第一幕　眉山少年',590,52)
   })
   return
  }
  ctxSave(1-title,()=>{
   write('苏轼',114,358,156,ink,'Brush',5)
   ctxSave(ease((s-.54)/.54),()=>write('是怎样成了',127,531,57,ink,'Song',9))
   ctxSave(ease((s-1.45)/.63),()=>write('苏东坡的？',112,718,124,red,'Brush',5))
  })
  ctxSave(title,()=>{
   write('北宋　 1037 — 1101',132,335,32,red,'Song',5)
   write('东坡行记',120,514,158,ink,'Brush',11)
   stamp('行記',810,449)
   write('第一幕　眉山少年',136,676,46,ink,'Song',4)
  })
 }

 function sceneBuffer(seconds,s){
  const doc=frame.contentDocument
  frame.time=seconds
  clock+=painted<0?34:Math.max(30,(s-painted)*1000)
  painted=s
  frame.contentWindow.paintNext(clock)
  const stage=doc.querySelector('canvas')
  if(stage.width!==canvas.width||stage.height!==canvas.height)throw Error('画面尺寸不符 '+stage.width+'×'+stage.height+' '+films[active].title)
  return stage
 }
 function poem(x,s){
  const {v,lead,body}=x,doc=frame.contentDocument,secs=Math.max(0,s-lead)
  const stage=sceneBuffer(Math.min(lengths[v]-.03,secs),s)
  ctx.drawImage(stage,0,0,W,H)
  const dark=doc.body.classList.contains('moonlight')||v===2||v===6||v===7
  rect(gradient(0,0,610,0,dark?'#1020299a':'#fff4d991',dark?'#10202900':'#fff4d900'))
  const color=dark?'#fff2cc':'#192f2c'
  ctx.shadowColor=dark?'#0a2228':'#fff6da';ctx.shadowBlur=ratio*7
  ctxSave(1-ease((s-lead+.58)/.6),()=>{
   vertical(films[v].title,tall?216:242,tall?221:155,77,color)
   vertical('宋苏轼',tall?115:151,tall?236:172,38,color)
   stamp('東坡',tall?91:127,tall?399:338)
  })
  const k=body.findLastIndex(([t])=>secs>=t)
  if(s>=lead&&k>=0){
   let start=k
   while(start>0&&!/[。！？]$/.test(body[start-1][1])&&k-start<2)start--
   const alpha=ease((x.len-s-.78)/1.1)
   for(let m=start;m<=k;m++)ctxSave(alpha*ease((secs-body[m][0]+.06)/.33),()=>{
    vertical(body[m][1].replace(/[，。！？；]/g,''),(tall?306:350)-92*(m-start),(tall?211:153)+45*(m-start),74,color)
   })
  }
  ctx.shadowBlur=0
 }
 async function renderAt(t){
  if(!res)res=await assets()
  if(abort)return
  const idx=Math.max(0,score.list.findLastIndex(x=>t>=x.start))
  const x=score.list[idx],s=t-x.start
  if(x.kind==='poem'||x.kind==='opening')await bind(x.v)
  else if(active!==-1&&score.list[idx+1]?.v!==active)release()
  if(abort)return
  ctx.setTransform(ratio,0,0,ratio,0,0)
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
  if(x.kind==='opening')coldOpen(s)
  else if(x.kind==='chapter'&&x.source)rewind(s)
  else if(x.kind==='poem')poem(x,s)
  else if(x.kind==='place')place(x,s)
  else card(x,s)
  // Soft veil of paper between stops, longer washes around poetry.
  const m=x.kind==='opening'||x.kind==='chapter'&&x.source?.length ? .31 : x.kind==='place' ? .61 : .86
  let veil=1-ease(Math.min(x.kind==='opening'?1:s,x.end-t)/m)
  if(veil>0)ctxSave(veil,()=>rect(paper))
  if(x.kind!=='poem'&&score.list[idx+1]?.kind==='poem'&&x.end-t<(films[x.v].url?6:2)&&active<0)bind(score.list[idx+1].v).catch(()=>{})
  return x
 }
 return {renderAt,close(){abort=true;release()}}
}
// Overlay the narrator and age-specific readings on gently ducked chapter music.
// Use the identical PCM for realtime listening and AAC export.
async function audioMix(score,notify=()=>{},cancel=()=>false,buffer=null){
 const rate=48000,len=Math.ceil(score.total*rate),channels=buffer?[buffer.getChannelData(0),buffer.getChannelData(1)]:[new Float32Array(len),new Float32Array(len)]
 const decoder=new OfflineAudioContext(2,1,rate)
 const inline=async src=>decoder.decodeAudioData((Uint8Array.fromBase64?Uint8Array.fromBase64(src.split(',')[1]):Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0))).buffer)
 // Fetch at most four ahead, including reused clips only once in this queue.
 const queue=[...new Set([...score.list.map(x=>x.source),...score.music.map(m=>themes[m.v]||media.music)].filter(s=>s&&!s.startsWith('data:')))]
 const ahead=new Map()
 const fetchAudio=async url=>{
  const r=await fetch(url)
  if(!r.ok)throw Error('音频载入失败，请稍后重试')
  return r.arrayBuffer()
 }
 const decode=async src=>{
  if(src.startsWith('data:'))return inline(src)
  while(queue.length&&ahead.size<4){
   const url=queue.shift()
   ahead.set(url,fetchAudio(url).catch(()=>null))
  }
  const bytes=await (ahead.get(src)||fetchAudio(src))
  ahead.delete(src)
  if(!bytes)throw Error('音频载入失败，请稍后重试')
  return decoder.decodeAudioData(bytes)
 }
 let idx=0
 for(const x of score.list){
  if(cancel())throw Error('已取消')
  notify(++idx/(score.list.length+score.music.length))
  if(!x.source)continue
  const clip=await decode(x.source),off=Math.round((x.start+x.lead)*rate)
  for(let c=0;c<2;c++){
   let a=clip.getChannelData(Math.min(c,clip.numberOfChannels-1)),b=channels[c]
   const cut=x.kind==='opening'?7.51:x.kind==='chapter'?3.38:0
   const size=Math.min(a.length,len-off,cut?Math.round(cut*rate):Infinity)
   for(let i=0;i<size;i++)b[off+i]=a[i]*(x.kind==='place'||x.kind==='chapter'?1.08:.91)*(cut?ease((size-i)/(.17*rate)):1)
  }
 }
 for(const m of score.music){
  if(cancel())throw Error('已取消')
  notify(++idx/(score.list.length+score.music.length))
  const bg=await decode(themes[m.v]||media.music)
  let local=0
  for(const x of score.list.filter(x=>x.start>=m.start&&x.start<m.end)){
   if(x.kind==='poem')continue
   const l=bg.getChannelData(0),r=bg.getChannelData(bg.numberOfChannels-1)
   const off=Math.round(x.start*rate),end=Math.round(x.end*rate)
   const following=score.list[score.list.indexOf(x)+1]
   for(let n=off;n<end;n++,local++){
    const s=(n-off)/rate,rest=(end-n)/rate
    let gain=x.kind==='place' ? .196+.13*(1-ease(s/.9)):x.source ? .19+.2*ease((s-3.28)/1.1)*(x.kind==='chapter'?1:0) : .43
    if(following?.kind==='poem'||end===Math.round(m.end*rate))gain*=ease(rest/1.8)
    if(local<rate)gain*=ease(local/rate)
    if(x.kind!=='place'&&following?.kind==='place')gain*=.46+.54*ease(rest/1.2)
    channels[0][n]+=gain*l[local%l.length]
    channels[1][n]+=gain*r[local%l.length]
   }
  }
 }
 for(const a of channels)for(let k=0;k<len;k++)if(Math.abs(a[k])>.9)a[k]=Math.sign(a[k])*(.9+.08*Math.tanh((Math.abs(a[k])-.9)*12))
 return channels
}
function stopIf(cancel){if(cancel())throw Error('已取消导出')}
async function encode(canvas,score,output,width=1920,notify=()=>{},cancel=()=>false,prepared){
 const h=width===1080?1920:width*9/16,fps=30,rate=48000
 const config={codec:width>1920?'avc1.640033':'avc1.640028',width,height:h,framerate:fps,bitrate:width>1920?17500000:6500000,latencyMode:'realtime',avc:{format:'avc'}}
 const ac={codec:'mp4a.40.2',sampleRate:rate,numberOfChannels:2,bitrate:192000}
 if(!window.VideoEncoder||!window.AudioEncoder||!(await VideoEncoder.isConfigSupported(config)).supported||!(await AudioEncoder.isConfigSupported(ac)).supported)throw Error('此浏览器缺少 H.264 或 AAC 编码器，请使用桌面版 Chrome')
 const data=prepared||await audioMix(score,q=>notify(q*.04),cancel)
 const total=Math.ceil(score.total*fps),dt=1e6/fps
 canvas.width=width;canvas.height=h
 const draw=renderer(canvas,score)
 let io=Promise.resolve(),failure=null
 const target=new Mp4Muxer.StreamTarget({chunked:true,chunkSize:2097152,onData:(bytes,p)=>{
  const part=bytes.slice()
  io=io.then(()=>output(part,p)).catch(e=>{failure=e})
 }})
 const mux=new Mp4Muxer.Muxer({target,video:{codec:'avc',width,height:h,frameRate:fps},audio:{codec:'aac',numberOfChannels:2,sampleRate:rate},fastStart:false,firstTimestampBehavior:'offset'})
 const video=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error:e=>{failure=e}})
 const audio=new AudioEncoder({output:(c,m)=>mux.addAudioChunk(c,m),error:e=>{failure=e}})
 let cursor=0
 try{
  video.configure(config);audio.configure(ac)
  for(let n=0;n<total;n++){
   stopIf(cancel)
   if(failure)throw failure
   const x=await draw.renderAt(n/fps)
   const frame=new VideoFrame(canvas,{timestamp:Math.round(n*dt),duration:Math.round((n+1)*dt)-Math.round(n*dt)})
   try{video.encode(frame,{keyFrame:n%60===0||n===Math.ceil(x.start*fps)})}finally{frame.close()}
   while(cursor<Math.min(data[0].length,(n+1)*rate/fps)){
    const count=Math.min(1024,data[0].length-cursor),pcm=new Float32Array(count*2)
    pcm.set(data[0].subarray(cursor,cursor+count));pcm.set(data[1].subarray(cursor,cursor+count),count)
    const packet=new AudioData({format:'f32-planar',sampleRate:rate,numberOfChannels:2,numberOfFrames:count,timestamp:Math.round(cursor*1e6/rate),data:pcm})
    audio.encode(packet);packet.close();cursor+=count
   }
   if(video.encodeQueueSize>6)await new Promise(r=>{video.ondequeue=r;setTimeout(r,45)})
   if(n%24===0){notify(.04+.96*n/total,x);await io;await new Promise(r=>setTimeout(r,0))}
  }
  await Promise.all([video.flush(),audio.flush()]);if(failure)throw failure
  mux.finalize();await io;if(failure)throw failure
  notify(1)
 }finally{
  draw.close()
  if(video.state!=='closed')video.close()
  if(audio.state!=='closed')audio.close()
  await io
 }
}
const room=el('Room'),canvas=el('Canvas'),select=el('Scope'),role=el('Role'),seek=el('Seek')
let plan,draw,ac,source,pcm,mixPromise,cancel=false,exporting=false,started=0,position=0,running=false,serial=0,painting=false,again=false,raf=0,waitTimer,resumeMusic=false,hasFullscreen=false
let soundPlan=s=>s,preroll=null,continuation=null
function title(){
 const scope=plan.scope
 return scope==='all'?'东坡行记':scope==='intro'?'东坡行记·开头':scope==='sample'?'东坡行记·黄州试映':scope[0]==='p'?films[+scope[1]].title:'东坡行记·'+periods[+scope[1]][0]
}
function label(x){
 if(!x)return ''
 return ({opening:'序 · 大江东去',ending:'尾声 · 常州',place:periods[x.v][0]+'　·　'+stops[x.j][2],chapter:'第'+(x.v+1)+'幕　'+periods[x.v][0],poem:films[x.v].title})[x.kind]
}
function notice(text){el('Notice').textContent=text}
function wake(){
 room.classList.remove('clean')
 clearTimeout(waitTimer)
 if(running)waitTimer=setTimeout(()=>{if(running)room.classList.add('clean')},2800)
}
function update(){
 const time=Math.min(position,plan.total)
 seek.value=time;seek.style.setProperty('--played',time/plan.total*100+'%')
 el('Clock').textContent=clock(time)+' / '+clock(plan.total)
 el('Label').textContent=label(plan.list.find(x=>x.end>time)||plan.list.at(-1))
}
function icon(){
 el('Play').innerHTML=glyph(!running)
 el('Play').setAttribute('aria-label',running?'暂停':'播放')
 el('Start').hidden=running||exporting||position>0&&position<plan.total
}
let waitingEnd=Infinity
function clockNow(){return running?Math.min(waitingEnd,plan.total,ac.currentTime-started):position}
function pause(){
 if(running)position=clockNow()
 running=false;cancelAnimationFrame(raf)
 if(continuation){continuation.onended=null;continuation.stop();continuation.disconnect();continuation=null}
 if(source){source.onended=null;source.stop();source.disconnect();source=null}
 icon();wake()
}
async function paint(){
 if(painting){again=true;return}
 painting=true
 try{
  do{
   again=false
   if(!room.open||!draw||exporting)break
   update()
   await draw.renderAt(position===0?Math.min(2,plan.total):position)
  }while(again)
 }catch(e){pause();notice('画面载入失败，请确认已开启 WebGL 2。'+e.message)}
 finally{painting=false}
}
function tick(){
 if(!running)return
 position=clockNow();paint();raf=requestAnimationFrame(tick)
}
function reset(){
 pause();serial++
 draw?.close();pcm=null;mixPromise=null;position=0
 plan=arrange(select.value,role.value);draw=renderer(canvas,plan)
 role.disabled=plan.scope.startsWith('p')
 seek.max=plan.total
 primeOpening()
 notice('正在准备画面…');icon()
 paint().then(()=>{if(el('Notice').textContent==='正在准备画面…')notice('')})
}
function primeOpening(){
 preroll=null
 if(plan.list[0].kind!=='opening')return
 const id=serial,s=soundPlan(plan)
 // Prepare only the river and the question while the viewer sees the first frame.
 const excerpt={...s,list:s.list.slice(0,2),music:s.music.slice(0,1),total:s.list[1].end}
 const buffer=new AudioBuffer({numberOfChannels:2,length:Math.ceil(excerpt.total*48000),sampleRate:48000})
 preroll=audioMix(excerpt,()=>{},()=>id!==serial,buffer).then(()=>buffer).catch(()=>null)
}
async function soundData(){
 if(pcm)return pcm
 const id=serial
 if(!mixPromise)mixPromise=(async()=>{
  // Reuse a single stereo buffer for every seek, including the full-length film.
  const buffer=ac.createBuffer(2,Math.ceil(plan.total*48000),48000)
  await audioMix(soundPlan(plan),q=>{if(id===serial&&!running)notice('准备音轨　'+Math.round(q*100)+'%')},()=>id!==serial,buffer)
  return buffer
 })()
 try{
  const buffer=await mixPromise
  if(id!==serial)throw Error('已取消')
  pcm=buffer
  return pcm
 }finally{if(id===serial)mixPromise=null}
}
async function play(){
 if(exporting)return
 if(running){pause();return}
 const id=serial
 try{
  if(!ac)ac=new AudioContext({sampleRate:48000})
  await ac.resume()
  let intro
  if(!pcm&&preroll&&position<6)intro=await preroll
  if(id!==serial)return
  const buf=intro||await soundData()
  if(id!==serial||running||exporting)return
  if(position>=plan.total-.01)position=0
  source=ac.createBufferSource();source.buffer=buf;source.connect(ac.destination)
  const finish=()=>{position=plan.total;running=false;pause();update()}
  waitingEnd=intro?intro.duration:Infinity
  if(!intro)source.onended=finish
  else source.onended=()=>{if(running&&!continuation&&waitingEnd!==Infinity)notice('正在缓冲下一段…')}
  started=ac.currentTime-position;source.start(0,position)
  running=true;notice('');icon();wake();tick()
  if(intro){
   const leader=source
   const whole=await soundData()
   if(!running||source!==leader||id!==serial)return
   continuation=ac.createBufferSource()
   continuation.buffer=whole;continuation.connect(ac.destination)
   continuation.onended=finish
   const when=Math.max(started+intro.duration,ac.currentTime)
   started=when-intro.duration;waitingEnd=Infinity;notice('')
   continuation.start(when,intro.duration)
  }
 }catch(e){if(id===serial){pause();notice(e.message)}}
}
function download(blob,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function lock(value){
 exporting=value
 el('Row').hidden=value;el('Job').hidden=!value
 for(const b of [select,seek,role,el('Back')])b.disabled=value
 if(!value)role.disabled=plan.scope.startsWith('p')
 icon()
}
async function save(){
 if(exporting)return
 pause()
 const width=+el('Size').value,filename=title()+(width===3840?'·4K':'·1080p')+'.mp4'
 let stream=null,blobParts=[]
 cancel=false;lock(true);notice('')
 el('Status').textContent='准备文件';el('Progress').value=0
 try{
  if(window.showSaveFilePicker){
   const handle=await showSaveFilePicker({suggestedName:filename,types:[{description:'MP4 影片',accept:{'video/mp4':['.mp4']}}]})
   stream=await handle.createWritable()
  }else if(width===3840&&plan.total>500)throw Error('长片 4K 请使用桌面版 Chrome，或改选 1080p')
  let size=0
  const write=async(a,p)=>{
   if(stream){await stream.write({type:'write',position:p,data:a});return}
   // StreamTarget may patch a previously written header at a nonzero offset.
   if(p===size){blobParts.push(new Blob([a]));size+=a.length}
   else{
    const old=new Blob(blobParts)
    blobParts=[old.slice(0,p),new Blob([a]),old.slice(p+a.length)]
    size=Math.max(size,p+a.length)
   }
  }
  const status=(f,x)=>{
   el('Progress').value=f
   el('Status').textContent=Math.round(f*100)+'%　'+(x?periods[x.v][0]:'准备音轨')
  }
  if(mixPromise)await soundData()
  const data=pcm?[pcm.getChannelData(0),pcm.getChannelData(1)]:null
  await encode(canvas,plan,write,width,status,()=>cancel,data)
  stopIf(()=>cancel)
  if(stream)await stream.close()
  else download(new Blob(blobParts,{type:'video/mp4'}),filename)
  notice('已导出　'+filename)
 }catch(e){
  if(stream)await stream.abort().catch(()=>{})
  notice(cancel||e.name==='AbortError'?'已取消导出':e.message)
 }finally{
  blobParts=[];lock(false);canvas.width=1600;canvas.height=900;paint()
 }
}
select.innerHTML='<option value="all">全片 · 东坡行记</option><option value="intro">只看开头 · 从赤壁到眉山</option><option value="sample">试映 · 汴京至庐山</option>'+
 '<optgroup label="人生八幕">'+periods.map(([n],v)=>`<option value="c${v}">${pad(v+1)}　${n}</option>`).join('')+'</optgroup>'+
 '<optgroup label="单首诗画">'+films.map((x,v)=>`<option value="p${v}">${x.title}</option>`).join('')+'</optgroup>'
select.onchange=role.onchange=reset
let seeking=false
seek.oninput=()=>{
 const target=+seek.value
 if(running){seeking=true;pause()}
 position=target;notice('');icon();paint()
}
seek.onchange=()=>{if(seeking){seeking=false;play()}}
el('Play').onclick=el('Start').onclick=play
canvas.onclick=()=>room.classList.contains('clean')?wake():play()
el('Export').onclick=save
el('Cancel').onclick=()=>{cancel=true;el('Status').textContent='正在取消'}
el('Subtitle').onclick=()=>download(new Blob(['\uFEFF',srt(plan)],{type:'text/plain;charset=utf-8'}),title()+'.srt')
if(!document.fullscreenEnabled)el('Full').hidden=true
el('Full').onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else{await document.documentElement.requestFullscreen();hasFullscreen=true}
 }catch{notice('浏览器未允许全屏')}
}
el('Launch').onclick=()=>{
 if(room.open)return
 clearVoice();resumeMusic=!score.paused;score.pause()
 role.value=narrator;room.showModal();reset()
}
el('Back').onclick=()=>room.close()
room.onpointermove=room.onfocusin=wake
room.onkeydown=e=>{
 if(exporting||e.target.matches('select,input'))return
 if(e.code==='Space'){e.preventDefault();play()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();seek.value=position+(e.key==='ArrowRight'?5:-5);seek.oninput();seek.onchange()
 }
}
room.oncancel=e=>{if(exporting){e.preventDefault();notice('请先取消导出')}}
room.onclose=()=>{
 pause();serial++;draw?.close();draw=null;pcm=null;mixPromise=null;preroll=null;resources=null;seeking=false
 if(hasFullscreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 hasFullscreen=false
 if(ac){ac.close();ac=null}
 if(resumeMusic)score.play().catch(()=>{})
}
return {arrange,renderer,encode,srt,audioMix}
})()
