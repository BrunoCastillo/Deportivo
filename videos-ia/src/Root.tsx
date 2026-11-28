import React from 'react';
import { Composition } from 'remotion';
import { EpisodeVideo } from './Video';
import { episodes, episodeFrames, FPS } from './episodes';

export const Root: React.FC = () => (
  <>
    {episodes.map((ep) => (
      <Composition key={ep.id} id={ep.id} component={EpisodeVideo as any} defaultProps={{ ep }} durationInFrames={episodeFrames(ep)} fps={FPS} width={1080} height={1920} />
    ))}
  </>
);
