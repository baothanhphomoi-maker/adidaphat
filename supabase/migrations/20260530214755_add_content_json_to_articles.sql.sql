/*
  # Add content_json column to articles table

  ## Purpose
  Store rich text content with structured blocks (paragraphs, headings, images, quotes, highlight boxes, lists)
  to support comprehensive article formatting.

  ## Changes
  1. Add `content_json` column to `articles` table
     - Type: JSONB (PostgreSQL native JSON type)
     - Default: NULL (backward compatible with existing articles)
  
  2. Add comment documenting the column usage

  ## Content Block Structure Reference
  Each block in content_json array has:
  - type: 'paragraph' | 'heading' | 'image' | 'pullquote' | 'highlight-box' | 'list' | 'divider'
  - content?: string (for paragraph, heading, highlight-box)
  - level?: number (for heading: 2, 3, 4)
  - imageUrl?: string (for image)
  - imageCaption?: string (for image)
  - quoteText?: string (for pullquote)
  - quoteAuthor?: string (for pullquote)
  - boxType?: 'info' | 'warning' | 'tip' | 'note' (for highlight-box)
  - boxTitle?: string (for highlight-box)
  - items?: string[] (for list)
  - isBold?: boolean (for paragraph)
  - isItalic?: boolean (for paragraph)

  ## Security
  - No RLS policy changes needed (existing policies apply)
  - JSON data is stored securely in database

  ## Backward Compatibility
  - Existing articles without content_json will render default content
  - content_json is optional (NULL by default)
*/

-- Add content_json column
ALTER TABLE articles 
ADD COLUMN IF NOT EXISTS content_json JSONB DEFAULT NULL;

-- Add comment
COMMENT ON COLUMN articles.content_json IS 
'Rich text content stored as JSON array of blocks. Each block type: paragraph, heading, image, pullquote, highlight-box, list, divider. Supports bold, italic, multiple images, captions, and formatted boxes.';
