'use client';

import { Editor } from '@/components/Editor/Editor';
import { PageContainer, HeaderBar, Button } from '@/components/primitives';
import { useState } from 'react';
import { CreateLandingPageSteps } from './_enum';
import { AIStarter } from './_components/AIStarter';
import { LandingForm } from './_components/LandingForm';
import { aiService, type AIComponent } from '@/services/ai';

export default function LandingGenerator() {
  const [currentStep, setCurrentStep] = useState<CreateLandingPageSteps>(
    CreateLandingPageSteps.AI_STARTER
  );
  const [initialLanding, setInitialLanding] = useState<{
    html: string;
    css: string;
    components: AIComponent[];
  } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleLandingFormSubmit = async (formData: unknown) => {
    const data = formData as {
      name: string;
      description: string;
      sourceType: 'figma' | 'default';
      figmaLink: string;
    };

    try {
      setIsGenerating(true);

      // Generate complete landing page in one API call
      const landingResponse = await aiService.generateLandingPage({
        name: data.name,
        description: data.description,
        sourceType: data.sourceType,
        figmaLink: data.figmaLink,
      });

      // Store the generated landing page with components
      setInitialLanding(landingResponse);

      // Move to editor step
      setCurrentStep(CreateLandingPageSteps.EDITOR);
    } catch (error) {
      console.error('Error generating landing page:', error);
      // TODO: Show error message to user (you can add a toast notification here)
    } finally {
      setIsGenerating(false);
    }
  };
  const handleSave = (html: string, css: string) => {
    console.log(html, css);
    // try {
    //   if (currentPage) {
    //     const updatedPage = await pagesApi.update(currentPage._id, {
    //       ...currentPage,
    //       html,
    //       css,
    //     });
    //     setCurrentPage(updatedPage);
    //   } else {
    //     const newPage = await pagesApi.create({
    //       title: "New Page",
    //       html,
    //       css,
    //       isPublished: false,
    //     });
    //     setCurrentPage(newPage);
    //   }
    // } catch (error) {
    //   console.error("Error saving page:", error);
    // }
  };

  return (
    <PageContainer>
      <div className='relative z-50'>
        <HeaderBar
          title='ویرایشگر لندینگ پیج'
          backLink={{ href: '/', label: '← بازگشت به صفحه اصلی' }}
          actions={
            <Button href='/list' variant='secondary'>
              لیست صفحات
            </Button>
          }
        />
      </div>

      {currentStep === CreateLandingPageSteps.AI_STARTER && (
        <AIStarter onStart={() => setCurrentStep(CreateLandingPageSteps.LANDING_FORM)} />
      )}
      {currentStep === CreateLandingPageSteps.LANDING_FORM && (
        <LandingForm onSubmit={handleLandingFormSubmit} isSubmitting={isGenerating} />
      )}
      {currentStep === CreateLandingPageSteps.EDITOR && initialLanding && (
        <div className='relative' style={{ height: 'calc(100vh - 73px)' }}>
          <Editor
            onSave={handleSave}
            initialHtml={initialLanding.html}
            initialCss={initialLanding.css}
            components={initialLanding.components}
          />
        </div>
      )}
    </PageContainer>
  );
}
