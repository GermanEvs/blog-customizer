import { useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import {
  defaultArticleState,
  fontFamilyOptions,
  fontSizeOptions,
  fontColors,
  backgroundColors,
  contentWidthArr,
  ArticleStateType
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  onApply: (state: ArticleStateType) => void;
};

export const ArticleParamsForm = ({ onApply }: ArticleParamsFormProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formState, setFormState] = useState(defaultArticleState);

  const handleToggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleCloseSidebar = () => {
    setIsOpen(false);
  };

  const handleFormChange = (field: keyof ArticleStateType) => (value: any) => {
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    onApply(formState);
    setIsOpen(false);
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState(defaultArticleState);
    onApply(defaultArticleState);
    setIsOpen(false);
  };

  return (
    <>
      <ArrowButton isOpen={isOpen} onClick={handleToggleSidebar} />
      <aside className={`${styles.container} ${isOpen ? styles.container_open : ''}`}>
        <form className={styles.form} onSubmit={handleApply} onReset={handleReset}>
          <Text size={31} weight={800} uppercase>
            Шрифт
          </Text>
          <Select
            selected={formState.fontFamilyOption}
            options={fontFamilyOptions}
            onChange={handleFormChange('fontFamilyOption')}
            title="Выберите шрифт"
          />

          <Separator />

          <Text size={31} weight={800} uppercase>
            Размер шрифта
          </Text>
          <RadioGroup
            name="fontSize"
            selected={formState.fontSizeOption}
            options={fontSizeOptions}
            onChange={handleFormChange('fontSizeOption')}
            title="Выберите размер шрифта"
          />

          <Separator />

          <Text size={31} weight={800} uppercase>
            Цвет шрифта
          </Text>
          <Select
            selected={formState.fontColor}
            options={fontColors}
            onChange={handleFormChange('fontColor')}
            title="Выберите цвет шрифта"
          />

          <Separator />

          <Text size={31} weight={800} uppercase>
            Цвет фона
          </Text>
          <Select
            selected={formState.backgroundColor}
            options={backgroundColors}
            onChange={handleFormChange('backgroundColor')}
            title="Выберите цвет фона"
          />

          <Separator />

          <Text size={31} weight={800} uppercase>
            Ширина контента
          </Text>
          <RadioGroup
            name="contentWidth"
            selected={formState.contentWidth}
            options={contentWidthArr}
            onChange={handleFormChange('contentWidth')}
            title="Выберите ширину контента"
          />

          <div className={styles.bottomContainer}>
            <Button title='Сбросить' htmlType='reset' type='clear' />
            <Button title='Применить' htmlType='submit' type='apply' />
          </div>
        </form>
      </aside>
    </>
  );
};