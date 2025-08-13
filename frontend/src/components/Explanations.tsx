// src/components/Explanations.tsx

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

// Data structure containing all explanations for the preprocessing steps.
const explanationsData = [
    {
        id: "cleaning",
        title: "Preliminary Cleaning",
        description: "Removes structural noise like tags, links, and formatting.",
        items: [
            {
                title: "Remove Newlines & Tabs",
                text: "Collapses multiple lines and tabs into single spaces for consistency.",
            },
            {
                title: "Strip HTML Tags",
                text: "Ensures only plain text remains by removing all HTML elements.",
            },
            {
                title: "Remove URLs",
                text: "Strips web links (http, https) from the text.",
            },
        ],
    },
    {
        id: "normalization",
        title: "Text Normalization",
        description: "Standardizes text for consistent processing.",
        items: [
            {
                title: "Expand Contractions",
                text: "Converts contractions into their full forms (e.g., \"don't\" becomes \"do not\").",
            },
            {
                title: "Convert to Lowercase",
                text: "Standardizes text by making all characters lowercase.",
            },
            {
                title: "Remove Accented Characters",
                text: "Converts accented characters to their ASCII equivalents (e.g., \"café\" to \"cafe\").",
            },
        ],
    },
    {
        id: "simplification",
        title: "Text Simplification & Refinement",
        description: "Reduces complexity for NLP models.",
        items: [
            {
                title: "Remove Special Characters",
                text: "Eliminates symbols and punctuation not essential for analysis.",
            },
            {
                title: "Remove Stopwords",
                text: "Removes common, non-informative words like 'is', 'a', and 'the'.",
            },
            {
                title: "Lemmatize",
                text: "Reduces words to their base or dictionary form (e.g., \"running\" becomes \"run\").",
            },
        ],
    },
];

/**
 * A component that displays explanations for each preprocessing step
 * using a collapsible accordion interface.
 */
export const Explanations = () => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    About the Preprocessing Steps
                </CardTitle>
                <CardDescription>
                    Learn more about what each option does to your text data.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {explanationsData.map((group) => (
                        <AccordionItem value={group.id} key={group.id}>
                            <AccordionTrigger>{group.title}</AccordionTrigger>
                            <AccordionContent className="space-y-4">
                                <p className="text-muted-foreground">{group.description}</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    {group.items.map((item) => (
                                        <li key={item.title}>
                                            <span className="font-semibold">{item.title}:</span> {item.text}
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
};