import {Config} from '@remotion/cli/config';

// 1080p H.264 MP4 that plays natively on iPhone (yuv420p, AAC audio)
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setCrf(18);
Config.setOverwriteOutput(true);
