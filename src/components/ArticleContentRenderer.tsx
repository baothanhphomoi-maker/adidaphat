import React from 'react';

export interface ContentBlock {
  type: ' paragraph' | 'heading' | 'image' | 'pullquote' | 'highlight-box' | 'list' | 'divider';
  content?: string;
  level?: number; // for heading (2, 3, 4)
  imageUrl?: string;
  imageCaption?: string;
  quoteText?: string;
  quoteAuthor?: string;
  boxType?: 'info' | 'warning' | 'tip' | 'note';
  boxTitle?: string;
  items?: string[]; // for list
  isBold?: boolean;
  isItalic?: boolean;
}

interface ArticleContentRendererProps {
  blocks: ContentBlock[];
}

export const ArticleContentRenderer: React.FC<ArticleContentRendererProps> = ({ blocks }) => {
  const renderBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p
            key={index}
            className={`mb-6 leading-relaxed text-gray-800 text-[17px] ${
              block.isBold ? 'font-semibold' : ''
            } ${block.isItalic ? 'italic' : ''}`}
          >
            {block.content}
          </p>
        );

      case 'heading':
        const HeadingTag = `h${block.level || 2}` as keyof JSX.IntrinsicElements;
        const headingSizes = {
          2: 'text-[26px] font-bold',
          3: 'text-[22px] font-bold',
          4: 'text-[19px] font-semibold',
        };
        return (
          <HeadingTag
            key={index}
            className={`${headingSizes[block.level || 2]} text-gray-900 mb-4 mt-8 pb-2 border-b-2 border-blue-50`}
          >
            {block.content}
          </HeadingTag>
        );

      case 'image':
        return (
          <div key={index} className="my-8">
            <div className="rounded-[12px] overflow-hidden shadow-md">
              <img
                src={block.imageUrl}
                alt={block.imageCaption || ''}
                className="w-full object-cover"
              />
            </div>
            {block.imageCaption && (
              <p className="text-center text-[14px] text-gray-500 italic mt-3 px-4">
                {block.imageCaption}
              </p>
            )}
          </div>
        );

      case 'pullquote':
        return (
          <blockquote
            key={index}
            className="my-8 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-l-[5px] border-blue-600 rounded-r-2xl"
          >
            <p className="text-[20px] font-semibold text-[#1E3A5F] leading-relaxed">
              "{block.quoteText}"
            </p>
            {block.quoteAuthor && (
              <cite className="block mt-3 text-[15px] text-gray-600 not-italic">
                — {block.quoteAuthor}
              </cite>
            )}
          </blockquote>
        );

      case 'highlight-box':
        const boxStyles = {
          info: {
            bg: 'bg-blue-50',
            border: 'border-blue-200',
            titleColor: 'text-blue-800',
            textColor: 'text-blue-900',
          },
          warning: {
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            titleColor: 'text-amber-800',
            textColor: 'text-amber-900',
          },
          tip: {
            bg: 'bg-green-50',
            border: 'border-green-200',
            titleColor: 'text-green-800',
            textColor: 'text-green-900',
          },
          note: {
            bg: 'bg-gray-50',
            border: 'border-gray-300',
            titleColor: 'text-gray-800',
            textColor: 'text-gray-900',
          },
        };
        const style = boxStyles[block.boxType || 'info'];
        return (
          <div
            key={index}
            className={`my-8 p-5 ${style.bg} border ${style.border} rounded-xl`}
          >
            {block.boxTitle && (
              <div className={`text-[13px] uppercase ${style.titleColor} font-bold mb-2`}>
                {block.boxTitle}
              </div>
            )}
            <p className={`text-[15px] ${style.textColor} leading-relaxed`}>
              {block.content}
            </p>
          </div>
        );

      case 'list':
        return (
          <ul key={index} className="list-none p-0 mb-6 my-8 space-y-3">
            {block.items?.map((item, idx) => (
              <li key={idx} className="relative pl-6 text-gray-800 leading-relaxed text-[17px]">
                <span className="absolute left-0 top-[9px] w-[6px] h-[6px] rounded-full bg-blue-600" />
                {item}
              </li>
            ))}
          </ul>
        );

      case 'divider':
        return (
          <hr key={index} className="my-10 border-gray-200" />
        );

      default:
        return null;
    }
  };

  return (
    <div className="article-content max-w-[680px] mx-auto">
      {blocks.map((block, index) => renderBlock(block, index))}
    </div>
  );
};

// Example content structure for reference:
export const exampleContent: ContentBlock[] = [
  {
    type: 'paragraph',
    content: 'Đây là sapo in đậm ở đầu bài viết, tổng hợp các thông tin quan trọng.',
    isBold: true,
  },
  {
    type: 'heading',
    level: 2,
    content: 'Tiêu đề phần 1 - Trung đề in đậm, size lớn',
  },
  {
    type: 'paragraph',
    content: 'Đây là đoạn text thường, giải thích chi tiết về nội dung.',
  },
  {
    type: 'image',
    imageUrl: 'https://images.pexels.com/photos/1100962/pexels-photo-1100962.jpeg',
    imageCaption: 'Chú thích ảnh size nhỏ hơn text, in nghiêng - Ảnh minh họa: Metro Bến Thành',
  },
  {
    type: 'pullquote',
    quoteText: 'Trích dẫn quan trọng từ chuyên gia hoặc nhân vật trong bài',
    quoteAuthor: 'Tên tác giả trích dẫn',
  },
  {
    type: 'highlight-box',
    boxType: 'warning',
    boxTitle: 'Lưu ý',
    content: 'Nội dung trong hộp box màu vàng, dùng để nhấn mạnh thông tin quan trọng.',
  },
  {
    type: 'list',
    items: [
      'Điểm thứ nhất trong danh sách',
      'Điểm thứ hai với nội dung chi tiết',
      'Điểm thứ ba để làm rõ vấn đề',
    ],
  },
];
