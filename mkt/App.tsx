import React, { useState, useCallback } from 'react';
import { generateImageFromPrompt } from './services/geminiService';
import { Spinner } from './components/Spinner';
import { ImagePlaceholder } from './components/ImagePlaceholder';

const aspectRatios = [
  { value: '1:1', label: 'مربع' },
  { value: '16:9', label: 'عریض' },
  { value: '9:16', label: 'عمودی' },
  { value: '4:3', label: 'منظره' },
  { value: '3:4', label: 'پرتره' },
];

const imageCountOptions = [
  { value: 1, label: '۱' },
  { value: 2, label: '۲' },
  { value: 4, label: '۴' },
];

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageUrls, setImageUrls] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');
  const [numberOfImages, setNumberOfImages] = useState<number>(2);

  const handleGenerateImage = useCallback(async () => {
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImageUrls(null);

    try {
      const urls = await generateImageFromPrompt(prompt, aspectRatio, numberOfImages);
      setImageUrls(urls);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'یک خطای ناشناخته رخ داد.';
      setError(`متاسفانه مشکلی در تولید تصویر به وجود آمد. لطفا دوباره تلاش کنید. (${errorMessage})`);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading, aspectRatio, numberOfImages]);
  
  const getGridColsClass = (count: number): string => {
    if (count === 1) return 'grid-cols-1';
    return 'grid-cols-2';
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white font-[Vazirmatn,sans-serif] p-4 sm:p-6 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-3xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            تولید کننده تصویر با هوش مصنوعی
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            ایده خود را به تصویر بکشید.
          </p>
        </header>

        <main>
          <div className="bg-gray-800 p-6 rounded-xl shadow-2xl">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="یک ربات که در حال اسکیت‌بورد سواری در مریخ است..."
              className="w-full h-28 p-4 bg-gray-700 text-gray-200 rounded-lg border-2 border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-300 resize-none"
              disabled={isLoading}
              aria-label="توضیحات تصویر"
            />
            
            <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label id="aspect-ratio-label" className="block text-sm font-medium text-gray-300 mb-2">ابعاد تصویر</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2" role="group" aria-labelledby="aspect-ratio-label">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio.value}
                      onClick={() => setAspectRatio(ratio.value)}
                      disabled={isLoading}
                      className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed ${
                        aspectRatio === ratio.value
                          ? 'bg-purple-600 text-white shadow-md'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                      aria-pressed={aspectRatio === ratio.value}
                    >
                      {ratio.label}
                    </button>
                  ))}
                </div>
              </div>
               <div>
                <label id="image-count-label" className="block text-sm font-medium text-gray-300 mb-2">تعداد تصاویر</label>
                <div className="grid grid-cols-3 gap-2" role="group" aria-labelledby="image-count-label">
                  {imageCountOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setNumberOfImages(option.value)}
                      disabled={isLoading}
                      className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed ${
                        numberOfImages === option.value
                          ? 'bg-purple-600 text-white shadow-md'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                      aria-pressed={numberOfImages === option.value}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerateImage}
              disabled={isLoading || !prompt.trim()}
              className="w-full mt-2 px-6 py-3 text-lg font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center shadow-lg"
            >
              {isLoading ? (
                <>
                  <Spinner />
                  <span className="mr-2">در حال تولید...</span>
                </>
              ) : (
                `تولید ${numberOfImages} تصویر`
              )}
            </button>
          </div>

          <div className="mt-8 w-full bg-gray-800 rounded-xl shadow-2xl flex items-center justify-center p-2" style={{ aspectRatio: aspectRatio.replace(':', ' / ') }}>
            {isLoading ? (
              <div className="flex flex-col items-center text-gray-400">
                <Spinner size="lg"/>
                <p className="mt-4">لطفا کمی صبر کنید، جادو در حال انجام است...</p>
              </div>
            ) : error ? (
              <div className="text-center text-red-400 p-4">
                <p className="font-bold">خطا!</p>
                <p>{error}</p>
              </div>
            ) : imageUrls ? (
              <div className={`grid ${getGridColsClass(imageUrls.length)} gap-2 w-full h-full`}>
                {imageUrls.map((url, index) => (
                   <img
                    key={index}
                    src={url}
                    alt={`${prompt} - تصویر ${index + 1}`}
                    className="w-full h-full object-contain rounded-lg"
                  />
                ))}
              </div>
            ) : (
              <ImagePlaceholder />
            )}
          </div>
        </main>
        <footer className="text-center text-gray-500 text-sm mt-8">
            <p>ساخته شده توسط محمد کمالی طاهری</p>
        </footer>
      </div>
    </div>
  );
};

export default App;