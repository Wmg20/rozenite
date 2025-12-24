import { useState, useEffect } from 'react';
import { Card, Text, Strong } from '@radix-ui/themes';
import { useRozenite } from '@rozenite/rozenite-react';

function App() {
  const { data } = useRozenite<{
    os: string;
    version: string;
    constants: Record<string, any>;
  }>();

  return (
    <Card size="2" style={{
      width: 400,
      margin: 'auto',
      marginTop: 50,
    }}>
      <Text as="div" size="3" weight="bold">
        Device Information
      </Text>
      {data ? (
        <>
          <Text as="div" color="gray" size="2">
            <Strong>OS:</Strong> {data.os}
          </Text>
          <Text as="div" color="gray" size="2">
            <Strong>Version:</Strong> {data.version}
          </Text>
          <Text as="div" size="2" weight="bold" style={{ marginTop: 10 }}>
            Constants:
          </Text>
          <Card style={{ maxHeight: 300, overflow: 'auto' }}>
            <pre>{JSON.stringify(data.constants, null, 2)}</pre>
          </Card>
        </>
      ) : (
        <Text as="div" color="gray" size="2">
          No data available.
        </Text>
      )}
    </Card>
  );
}

export default App;
