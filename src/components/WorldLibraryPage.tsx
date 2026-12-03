import React from 'react';
import { Character, PageData } from '../types';
import WorldView from './WorldView';
import CharacterList from './CharacterList';

interface WorldLibraryPageProps {
  data: PageData;
  characters: Character[];
  basePath: string;
}

function WorldLibraryPage({ data, characters, basePath }: WorldLibraryPageProps): JSX.Element {
  return (
    <>
      <WorldView data={data} />
      <CharacterList characters={characters} basePath={basePath} />
    </>
  );
}

export default WorldLibraryPage;
