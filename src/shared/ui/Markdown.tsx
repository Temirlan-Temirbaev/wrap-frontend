import MarkdownComponent from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

export const Markdown = ({ markdown }: { markdown: string }) => {
    const components = {
        img: ({ node, src, alt, ...props }: any) => (
            <img 
                src={src || ''} 
                alt={alt || 'Image'} 
                className="rounded-lg my-4 max-w-full h-auto"
                {...props}
            />
        ),
        p: ({ node, children, ...props }: any) => {
            const hasOnlyImg = 
                node.children.length === 1 && 
                node.children[0].tagName === 'img';
            
            if (hasOnlyImg) {
                return <>{children}</>;
            }
            
            return <p {...props}>{children}</p>;
        },
        table: ({ node, children, ...props }: any) => (
            <div className="my-4 overflow-x-auto">
                <table className="markdown-table">{children}</table>
            </div>
        ),
        video: ({ node, ...props }: any) => (
            <div className="my-4 video-container">
                <video 
                    {...props} 
                    className="rounded-lg w-full h-full" 
                    controls
                />
            </div>
        ),
    };

    return (
        <>
            <MarkdownComponent 
                remarkPlugins={[remarkGfm]} 
                rehypePlugins={[rehypeRaw]}
                components={components}
            >
                {markdown}
            </MarkdownComponent>

            <style jsx>{`
                .markdown-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 16px 0;
                }
                :global(.markdown-table th),
                :global(.markdown-table td) {
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    padding: 8px;
                    text-align: left;
                }
                :global(.markdown-table th) {
                    background-color: rgba(255, 255, 255, 0.1);
                }
                // .video-container {
                //     position: relative;
                //     padding-bottom: 56.25%; /* 16:9 aspect ratio */
                //     height: 0;
                //     overflow: hidden;
                //     max-width: 100%;
                // }
                // :global(.video-container video) {
                //     position: absolute;
                //     top: 0;
                //     left: 0;
                //     width: 100%;
                //     height: 100%;
                //     border: none;
                }
                :global(img) {
                    max-width: 100%;
                    height: auto;
                    display: block;
                }
            `}</style>
        </>
    );
};