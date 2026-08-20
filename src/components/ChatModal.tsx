import React from 'react';
import { Equipment } from '../types';
import { MobiloChatbot } from './MobiloChatbot';

interface ChatModalProps {
  equipment?: Equipment | null;
  onClose: () => void;
  onSelectEquipment?: (equipment: Equipment) => void;
  onNavigateToCatalog?: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({
  equipment,
  onClose,
  onSelectEquipment,
  onNavigateToCatalog,
}) => {
  return (
    <MobiloChatbot
      isOpen={true}
      onClose={onClose}
      contextEquipment={equipment}
      onSelectEquipment={onSelectEquipment}
      onNavigateToCatalog={onNavigateToCatalog}
    />
  );
};
