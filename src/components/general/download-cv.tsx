'use client';

import Button from '@/components/general/button';

const DownloadCV = () => {
  return (
    <Button
      onClick={() => window?.open('/files/ashfaque-resume-2026.pdf', '_blank')}
    >
      Download CV
    </Button>
  );
};

export default DownloadCV;
