import React, { useState } from 'react';
import { Type, Heading1, Heading2, Image, Quote, AlertCircle, Info, Lightbulb, List, Minus, Eye, CreditCard as Edit3, X, Upload, Save } from 'lucide-react';
import { ContentBlock } from './ArticleContentRenderer';

interface RichTextEditorProps {
  initialContent?: ContentBlock[];
  onSave: (content: ContentBlock[]) => void;
  onCancel: () => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialContent = [],
  onSave,
  onCancel,
}) => {
  const [blocks, setBlocks] = useState<ContentBlock[]>(initialContent);
  const [preview, setPreview] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [showTypeSelector, setShowTypeSelector] = useState(false);

  const addBlock = (type: ContentBlock['type']) => {
    const newBlock: ContentBlock = { type };
    if (type === 'paragraph') {
      newBlock.content = '';
    } else if (type === 'heading') {
      newBlock.level = 2;
      newBlock.content = '';
    } else if (type === 'image') {
      newBlock.imageUrl = '';
      newBlock.imageCaption = '';
    } else if (type === 'pullquote') {
      newBlock.quoteText = '';
      newBlock.quoteAuthor = '';
    } else if (type === 'highlight-box') {
      newBlock.boxType = 'info';
      newBlock.boxTitle = '';
      newBlock.content = '';
    } else if (type === 'list') {
      newBlock.items = [''];
    }
    setBlocks([...blocks, newBlock]);
    setEditingIndex(blocks.length);
    setShowTypeSelector(false);
  };

  const updateBlock = (index: number, updates: Partial<ContentBlock>) => {
    const updated = [...blocks];
    updated[index] = { ...updated[index], ...updates };
    setBlocks(updated);
  };

  const removeBlock = (index: number) => {
    setBlocks(blocks.filter((_, i) => i !== index));
    setEditingIndex(null);
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= blocks.length) return;
    const updated = [...blocks];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    setBlocks(updated);
  };

  const addButton = (type: ContentBlock['type'], icon: React.ReactNode, label: string) => (
    <button
      onClick={() => addBlock(type)}
      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-400 transition-colors text-sm font-medium text-gray-700"
    >
      {icon}
      {label}
    </button>
  );

  const renderBlockEditor = (block: ContentBlock, index: number) => {
    const isEditing = editingIndex === index;

    return (
      <div
        key={index}
        className={`relative border-2 rounded-lg mb-4 transition-all ${
          isEditing ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
        }`}
      >
        {/* Block Controls */}
        <div className="absolute top-2 right-2 flex gap-1 z-10">
          <button
            onClick={() => moveBlock(index, 'up')}
            className="p-1 hover:bg-gray-200 rounded text-gray-500"
            title="Di chuyển lên"
          >
            ↑
          </button>
          <button
            onClick={() => moveBlock(index, 'down')}
            className="p-1 hover:bg-gray-200 rounded text-gray-500"
            title="Di chuyển xuống"
          >
            ↓
          </button>
          <button
            onClick={() => setEditingIndex(isEditing ? null : index)}
            className={`p-1 rounded ${isEditing ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 text-gray-500'}`}
            title={isEditing ? 'Xong' : 'Sửa'}
          >
            <Edit3 size={16} />
          </button>
          <button
            onClick={() => removeBlock(index)}
            className="p-1 hover:bg-red-100 rounded text-red-500"
            title="Xóa"
          >
            <X size={16} />
          </button>
        </div>

        {/* Block Type Badge */}
        <div className="absolute top-2 left-2 z-10">
          <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-600">
            {block.type.toUpperCase()}
          </span>
        </div>

        {/* Block Content */}
        <div className="pt-10 px-4 pb-4">
          {!isEditing ? (
            // Preview Mode
            <div className="pointer-events-none">
              {renderBlockPreview(block)}
            </div>
          ) : (
            // Edit Mode
            <div className="space-y-3">
              {renderBlockEditForm(block, index)}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderBlockPreview = (block: ContentBlock) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p className={`text-gray-800 ${block.isBold ? 'font-semibold' : ''} ${block.isItalic ? 'italic' : ''}`}>
            {block.content || 'Nhấp để sửa đoạn văn...'}
          </p>
        );
      case 'heading':
        return (
          <p className={`font-bold text-gray-900 ${block.level === 2 ? 'text-xl' : 'text-lg'}`}>
            {block.content || 'Nhấp để sửa tiêu đề...'}
          </p>
        );
      case 'image':
        return (
          <div>
            {block.imageUrl && (
              <img src={block.imageUrl} alt="" className="max-h-32 rounded" />
            )}
            <p className="text-sm text-gray-500 italic mt-1">
              {block.imageCaption || 'Nhấp để thêm ảnh...'}
            </p>
          </div>
        );
      case 'pullquote':
        return (
          <blockquote className="border-l-4 border-blue-600 pl-4 py-2 bg-blue-50 rounded">
            <p className="text-gray-800 italic">"{block.quoteText || 'Nhấp để sửa trích dẫn...'}"</p>
            {block.quoteAuthor && (
              <cite className="text-sm text-gray-600">— {block.quoteAuthor}</cite>
            )}
          </blockquote>
        );
      case 'highlight-box':
        return (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded">
            {block.boxTitle && (
              <div className="text-xs font-bold text-amber-800 mb-1">{block.boxTitle}</div>
            )}
            <p className="text-sm text-amber-900">{block.content || 'Nhấp để sửa nội dung box...'}</p>
          </div>
        );
      case 'list':
        return (
          <ul className="list-disc list-inside text-gray-800">
            {(block.items || []).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        );
      default:
        return <p className="text-gray-400">Block type: {block.type}</p>;
    }
  };

  const renderBlockEditForm = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <>
            <textarea
              value={block.content || ''}
              onChange={(e) => updateBlock(index, { content: e.target.value })}
              placeholder="Nội dung đoạn văn..."
              className="w-full p-3 border rounded-lg min-h-[100px] focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={block.isBold || false}
                  onChange={(e) => updateBlock(index, { isBold: e.target.checked })}
                />
                <span className="text-sm">In đậm</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={block.isItalic || false}
                  onChange={(e) => updateBlock(index, { isItalic: e.target.checked })}
                />
                <span className="text-sm">In nghiêng</span>
              </label>
            </div>
          </>
        );

      case 'heading':
        return (
          <>
            <input
              type="text"
              value={block.content || ''}
              onChange={(e) => updateBlock(index, { content: e.target.value })}
              placeholder="Nội dung tiêu đề..."
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-lg font-semibold"
            />
            <select
              value={block.level || 2}
              onChange={(e) => updateBlock(index, { level: parseInt(e.target.value) })}
              className="w-full p-2 border rounded-lg mt-2"
            >
              <option value={2}>Heading 2 (Lớn)</option>
              <option value={3}>Heading 3 (Trung)</option>
              <option value={4}>Heading 4 (Nhỏ)</option>
            </select>
          </>
        );

      case 'image':
        return (
          <>
            <div className="flex gap-2">
              <input
                type="text"
                value={block.imageUrl || ''}
                onChange={(e) => updateBlock(index, { imageUrl: e.target.value })}
                placeholder="URL ảnh (hoặc upload ở Supabase Storage)..."
                className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <a
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Upload size={16} />
                Upload
              </a>
            </div>
            <input
              type="text"
              value={block.imageCaption || ''}
              onChange={(e) => updateBlock(index, { imageCaption: e.target.value })}
              placeholder="Chú thích ảnh (optional)..."
              className="w-full p-3 border rounded-lg mt-2 focus:ring-2 focus:ring-blue-500"
            />
          </>
        );

      case 'pullquote':
        return (
          <>
            <textarea
              value={block.quoteText || ''}
              onChange={(e) => updateBlock(index, { quoteText: e.target.value })}
              placeholder="Nội dung trích dẫn..."
              className="w-full p-3 border rounded-lg min-h-[80px] focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              value={block.quoteAuthor || ''}
              onChange={(e) => updateBlock(index, { quoteAuthor: e.target.value })}
              placeholder="Tác giả trích dẫn (optional)..."
              className="w-full p-3 border rounded-lg mt-2 focus:ring-2 focus:ring-blue-500"
            />
          </>
        );

      case 'highlight-box':
        return (
          <>
            <select
              value={block.boxType || 'info'}
              onChange={(e) => updateBlock(index, { boxType: e.target.value as any })}
              className="w-full p-2 border rounded-lg mb-2"
            >
              <option value="info">Xanh dương - Thông tin</option>
              <option value="warning">Vàng - Cảnh báo</option>
              <option value="tip">Xanh lá - Mẹo</option>
              <option value="note">Xám - Ghi chú</option>
            </select>
            <input
              type="text"
              value={block.boxTitle || ''}
              onChange={(e) => updateBlock(index, { boxTitle: e.target.value })}
              placeholder="Tiêu đề box (vd: Lưu ý, Quan trọng)..."
              className="w-full p-3 border rounded-lg mb-2 focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              value={block.content || ''}
              onChange={(e) => updateBlock(index, { content: e.target.value })}
              placeholder="Nội dung box..."
              className="w-full p-3 border rounded-lg min-h-[80px] focus:ring-2 focus:ring-blue-500"
            />
          </>
        );

      case 'list':
        return (
          <>
            {(block.items || []).map((item, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => {
                    const newItems = [...(block.items || [])];
                    newItems[idx] = e.target.value;
                    updateBlock(index, { items: newItems });
                  }}
                  placeholder={`Điểm ${idx + 1}...`}
                  className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => {
                    const newItems = (block.items || []).filter((_, i) => i !== idx);
                    updateBlock(index, { items: newItems });
                  }}
                  className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
            <button
              onClick={() => {
                const newItems = [...(block.items || []), ''];
                updateBlock(index, { items: newItems });
              }}
              className="w-full p-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
            >
              + Thêm điểm mới
            </button>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 shadow-sm z-50">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Rich Text Editor</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPreview(!preview)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  preview
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Eye size={16} />
                {preview ? 'Edit Mode' : 'Preview'}
              </button>
              <button
                onClick={onCancel}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
              >
                Hủy
              </button>
              <button
                onClick={() => onSave(blocks)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              >
                <Save size={16} />
                Lưu
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="max-w-4xl mx-auto px-6 py-6">
        {!preview ? (
          <>
            {/* Add Block Buttons */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-sm text-gray-500 font-medium">Thêm block</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {addButton('paragraph', <Type size={16} />, 'Đoạn văn')}
                {addButton('heading', <Heading1 size={16} />, 'Tiêu đề')}
                {addButton('image', <Image size={16} />, 'Ảnh')}
                {addButton('pullquote', <Quote size={16} />, 'Trích dẫn')}
                {addButton('highlight-box', <AlertCircle size={16} />, 'Box')}
                {addButton('list', <List size={16} />, 'Danh sách')}
                {addButton('divider', <Minus size={16} />, 'Ngăn cách')}
              </div>
            </div>

            {/* Blocks */}
            {blocks.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p className="text-lg mb-2">Chưa có nội dung</p>
                <p className="text-sm">Nhấp vào các nút bên trên để thêm block</p>
              </div>
            ) : (
              blocks.map((block, index) => renderBlockEditor(block, index))
            )}
          </>
        ) : (
          // Preview Mode
          <div className="bg-white rounded-xl shadow-lg p-10">
            <div className="max-w-[680px] mx-auto">
              {blocks.map((block, index) => (
                <div key={index}>
                  {renderBlockPreview(block)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
