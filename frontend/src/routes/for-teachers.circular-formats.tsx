import { createRoute, useNavigate } from '@tanstack/react-router';
import { Route as forTeachersRoute } from './for-teachers';
import { useCallback } from 'react';
import { Box, Typography } from '@mui/material';
import { FONT_HEADING, FONT_MONO, MAX_CONTENT_WIDTH } from '@/lib/constants';
import { useSEO, breadcrumbSchema } from '@/hooks/useSEO';
import { findCardDeep, getCardPath } from '@/lib/utils';
import teachersData from '@/data/teachers.json';
import teacherContents from '@/data/teacher-contents-circular.json';
import PageIntro from '@/components/PageIntro';
import navigationData from '@/data/navigation.json';
import {
    BackButton, EmptyState, LeafView, FolderCard, ResourceCardWrapper,
    TeacherBreadcrumbs
} from '@/features/teachers/components/TeacherShared';
import type { FolderContents } from '@/features/teachers/components/TeacherShared';

function CircularFormatsPage(): React.ReactElement {
    const navigate = useNavigate();
    const { folder: selectedFolder, leaf: selectedLeaf } = Route.useSearch();
    const mainCard = teachersData.mainCards.find((c) => c.id === 'circular-formats');
    const parentLabel = navigationData.headerLinks.find((l) => l.route === '/for-teachers')?.label ?? 'For Teachers';
    const pageTitle = mainCard?.title ?? '';
    const allSubCards = mainCard?.subCards ?? [];

    const currentFolder = selectedFolder ? findCardDeep(selectedFolder, allSubCards) : null;
    const folderChildren = currentFolder?.subCards ?? [];
    const currentLeafItem = selectedLeaf ? findCardDeep(selectedLeaf, allSubCards) : null;

    const viewingLeaf = selectedLeaf && currentLeafItem ? currentLeafItem : null;

    useSEO({
        title: viewingLeaf ? viewingLeaf.title : (pageTitle || 'Circulars & Formats'),
        description: viewingLeaf?.description || 'KVS circulars and office formats: GOI rules, KVS rules, admission, time table, CBSE/NIOS formats, morning assembly and more.',
        canonicalPath: viewingLeaf ? `/for-teachers/circular-formats?leaf=${viewingLeaf.id}` : '/for-teachers/circular-formats',
        ogImage: viewingLeaf ? `/images/og/leaves/circular-formats__${viewingLeaf.id}.png` : '/images/og-circular.png',
        jsonLd: breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'For Teachers', path: '/for-teachers' },
            { name: pageTitle || 'Circulars & Formats', path: '/for-teachers/circular-formats' },
        ]),
    });

    const handleBack = useCallback(() => {
        if (selectedLeaf) {
            navigate({
                to: '/for-teachers/circular-formats',
                search: selectedFolder ? { folder: selectedFolder } : {},
            });
        } else if (selectedFolder) {
            const path = getCardPath(selectedFolder, allSubCards);
            if (path && path.length > 1) {
                navigate({
                    to: '/for-teachers/circular-formats',
                    search: { folder: path[path.length - 2].id },
                });
            } else {
                navigate({ to: '/for-teachers/circular-formats', search: {} });
            }
        } else {
            navigate({ to: '/for-teachers' });
        }
    }, [selectedLeaf, selectedFolder, navigate, allSubCards]);

    const handleOpenLink = useCallback((url?: string) => {
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
    }, []);

    if (selectedLeaf && currentLeafItem) {
        return (
            <Box sx={{ maxWidth: MAX_CONTENT_WIDTH, mx: 'auto', px: { xs: 2, md: 4 }, py: 4 }}>
                <TeacherBreadcrumbs
                    items={[
                        { label: parentLabel, onClick: () => navigate({ to: '/for-teachers' }) },
                        { label: pageTitle, onClick: () => navigate({ to: '/for-teachers/circular-formats', search: {} }) },
                        ...(() => {
                            const folderPath = selectedFolder ? getCardPath(selectedFolder, allSubCards) : null;
                            return (folderPath || []).map((item) => ({
                                label: item.title,
                                onClick: () => navigate({ to: '/for-teachers/circular-formats', search: { folder: item.id } }),
                            }));
                        })(),
                        { label: currentLeafItem.title, isCurrent: true },
                    ]}
                />
                {currentLeafItem.id === 'cpd' && (
                    <Box
                        component="a"
                        href="/cpd-certificate/"
                        sx={{
                            display: 'block',
                            mb: 3,
                            bgcolor: 'var(--color-yellow)',
                            border: '3px solid var(--color-border)',
                            boxShadow: '5px 5px 0px var(--color-shadow)',
                            p: { xs: 3, md: 4 },
                            textDecoration: 'none',
                            color: '#1A1A1A',
                            transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                            '&:hover': { transform: 'translate(-3px, -3px)', boxShadow: '8px 8px 0px var(--color-shadow)' },
                        }}
                    >
                        <Typography sx={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: { xs: '1.15rem', md: '1.4rem' }, mb: 0.5 }}>
                            CPD Certificate Generator
                        </Typography>
                        <Typography sx={{ fontSize: '0.95rem', color: 'rgba(26, 26, 26, 0.78)' }}>
                            Apne school ke staff ke CPD certificates ek hi PDF me banayein - free tool
                        </Typography>
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mt: 1.5, fontFamily: FONT_MONO, fontSize: '0.85rem', fontWeight: 700 }}>
                            Open tool &rarr;
                        </Box>
                    </Box>
                )}

                <LeafView
                    title={currentLeafItem.title}
                    description={currentLeafItem.description}
                    driveUrl={currentLeafItem.driveUrl || ''}
                    contents={(teacherContents as unknown as Record<string, FolderContents | undefined>)[currentLeafItem.id]}
                    onBack={handleBack}
                    onOpenLink={handleOpenLink}
                    introId={currentLeafItem.id}
                />
            </Box>
        );
    }

    if (selectedFolder && currentFolder) {
        return (
            <Box sx={{ maxWidth: MAX_CONTENT_WIDTH, mx: 'auto', px: { xs: 2, md: 4 }, py: 4 }}>
                <TeacherBreadcrumbs
                    items={[
                        { label: parentLabel, onClick: () => navigate({ to: '/for-teachers' }) },
                        { label: pageTitle, onClick: () => navigate({ to: '/for-teachers/circular-formats', search: {} }) },
                        ...(() => {
                            const folderPath = getCardPath(selectedFolder, allSubCards);
                            return (folderPath || []).map((item, idx) => ({
                                label: item.title,
                                isCurrent: idx === (folderPath?.length ?? 0) - 1,
                                onClick: idx < (folderPath?.length ?? 0) - 1 ? () => navigate({ to: '/for-teachers/circular-formats', search: { folder: item.id } }) : undefined,
                            }));
                        })(),
                    ]}
                />
                <BackButton onClick={handleBack} />
                <Typography sx={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: { xs: '1.5rem', md: '2rem' }, mb: 1 }}>
                    {currentFolder.title}
                </Typography>
                <Typography sx={{ fontFamily: FONT_MONO, fontSize: '0.9rem', color: 'var(--color-text-secondary)', mb: 2 }}>
                    {currentFolder.description}
                </Typography>
                {folderChildren.length === 0 ? (
                    <EmptyState title="No resources yet" message="Resources will appear here once added." />
                ) : (
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 3 }}>
                        {folderChildren.map((child: any) => {
                            const childHasChildren = child.hasSubCards && !!child.subCards?.length;
                            if (childHasChildren) {
                                return (
                                    <FolderCard
                                        key={child.id}
                                        title={child.title}
                                        description={child.description}
                                        parentTitle={currentFolder.title}
                                        onClick={() => navigate({ to: '/for-teachers/circular-formats', search: { folder: child.id } })}
                                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate({ to: '/for-teachers/circular-formats', search: { folder: child.id } }); } }}
                                    />
                                );
                            }
                            return (
                                <ResourceCardWrapper
                                    key={child.id}
                                    item={child}
                                    subject={currentFolder.title}
                                    onView={() => navigate({ to: '/for-teachers/circular-formats', search: { folder: selectedFolder, leaf: child.id } })}
                                    onDownload={(url) => window.open(url, '_blank')}
                                />
                            );
                        })}
                    </Box>
                )}
                <PageIntro page={currentFolder.id} />
            </Box>
        );
    }

    return (
        <Box sx={{ maxWidth: MAX_CONTENT_WIDTH, mx: 'auto', px: { xs: 2, md: 4 }, py: 4 }}>
            <TeacherBreadcrumbs
                items={[
                    { label: parentLabel, onClick: () => navigate({ to: '/for-teachers' }) },
                    { label: pageTitle, isCurrent: true },
                ]}
            />
            <BackButton onClick={handleBack} />
            <Typography sx={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: { xs: '1.5rem', md: '2rem' }, mb: 1 }}>
                {pageTitle}
            </Typography>
            <Typography sx={{ fontFamily: FONT_MONO, fontSize: '0.9rem', color: 'var(--color-text-secondary)', mb: 4 }}>
                {mainCard?.description ?? ''}
            </Typography>

            {allSubCards.length === 0 ? (
                <EmptyState title="No resources yet" message="Resources will appear here once added." />
            ) : (
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 3 }}>
                    {allSubCards.map((subCard) => {
                        const hasChildren = subCard.hasSubCards && !!subCard.subCards?.length;
                        if (hasChildren) {
                            return (
                                <FolderCard
                                    key={subCard.id}
                                    title={subCard.title}
                                    description={subCard.description}
                                    parentTitle={pageTitle}
                                    onClick={() => navigate({ to: '/for-teachers/circular-formats', search: { folder: subCard.id } })}
                                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate({ to: '/for-teachers/circular-formats', search: { folder: subCard.id } }); } }}
                                />
                            );
                        }
                        return (
                            <ResourceCardWrapper
                                key={subCard.id}
                                item={subCard}
                                subject={pageTitle}
                                onView={(id) => navigate({ to: '/for-teachers/circular-formats', search: { leaf: id } })}
                                onDownload={(url) => window.open(url, '_blank')}
                            />
                        );
                    })}
                </Box>
            )}
            <PageIntro page="circular-formats" />
        </Box>
    );
}

export const Route = createRoute({
    getParentRoute: () => forTeachersRoute,
    path: 'circular-formats',
    component: CircularFormatsPage,
    validateSearch: (search: Record<string, unknown>): { folder?: string; leaf?: string } => ({
        folder: typeof search.folder === 'string' ? search.folder : undefined,
        leaf: typeof search.leaf === 'string' ? search.leaf : undefined,
    }),
});