import React, { useState } from 'react';
import { View, Button, Text } from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import { useTailwind } from 'tailwind-rn';

const FileUpload: React.FC = () => {
  const [fileResponse, setFileResponse] = useState<DocumentPicker.DocumentPickerResponse | null>(null);
  const tailwind = useTailwind();

  const handleDocumentSelection = async () => {
    try {
      const response = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });
      setFileResponse(response);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.warn('Cancelled');
      } else {
        console.error(err);
      }
    }
  };

  return (
    <View style={tailwind('w-full p-4')}>    
      <Button title="Upload File" onPress={handleDocumentSelection} />
      {fileResponse && <Text>File: {fileResponse.name}</Text>}
    </View>
  );
};

export default FileUpload;
