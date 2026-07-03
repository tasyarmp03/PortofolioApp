import { COLOR } from '@/app/constans/color';
import { StyleSheet, TouchableOpacity } from 'react-native';
import React, { FC } from 'react';
import { Text } from 'react-native';

interface Props {
  name: string;
  handleChangeRecipe: (name: string) => void;
  selectedName: string;
}

const TagItem: FC<Props> = ({ name, handleChangeRecipe, selectedName }) => {
  const isSelected = selectedName === name;

  return (
    <TouchableOpacity
      onPress={() => handleChangeRecipe(isSelected ? '' : name)}
      style={[styles.tag, isSelected && styles.tagSelected]}
      activeOpacity={0.75}
    >
      <Text style={[styles.tagText, isSelected && styles.tagTextSelected]}>
        {name}
      </Text>
    </TouchableOpacity>
  );
};

export default TagItem;

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLOR.border,
    backgroundColor: COLOR.white,
    marginRight: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  tagSelected: {
    backgroundColor: COLOR.sageGreen,
    borderColor: COLOR.sageGreen,
    elevation: 3,
    shadowColor: COLOR.sageGreen,
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  tagText: {
    color: COLOR.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  tagTextSelected: {
    color: COLOR.white,
    fontWeight: '700',
  },
});
