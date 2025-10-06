


import React from 'react'

function Test() {
    return (
        <body class="bg-background-light dark:bg-background-dark font-display">
            <div class="flex flex-col min-h-screen">
                <header
                    class="bg-white dark:bg-background-dark border-b border-border-light dark:border-border-dark sticky top-0 z-10">
                    <div class="container mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <svg class="text-primary size-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z"
                                    fill="currentColor"></path>
                            </svg>
                            <div>
                                <h1 class="text-xl font-bold text-foreground-light dark:text-foreground-dark">
                                    ReviewDale
                                </h1>
                                <p class="text-2xs text-subtle-light dark:text-subtle-dark">Product Research. Simplified.</p>
                            </div>
                        </div>
                        <div class="flex-grow flex items-center justify-center">
                            <div class="flex items-center gap-2">
                                <nav class="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1 text-xs">
                                    <div class="flex items-center">
                                        <a class="flex items-center gap-2 text-primary dark:text-primary px-3 py-1.5 rounded-md bg-white dark:bg-gray-700 shadow-sm"
                                            href="#">
                                            <span class="material-symbols-outlined text-sm">lightbulb</span>
                                            <span class="font-bold">My Recommendations</span>
                                        </a>
                                        <a class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark hover:text-foreground-light dark:hover:text-foreground-dark px-3 py-1.5 rounded-md"
                                            href="#">
                                            <span class="material-symbols-outlined text-sm">search</span>
                                            <span class="font-medium">Discover</span>
                                        </a>
                                        <a class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark hover:text-foreground-light dark:hover:text-foreground-dark px-3 py-1.5 rounded-md"
                                            href="#">
                                            <span class="material-symbols-outlined text-sm">grid_view</span>
                                            <span class="font-medium">Browse</span>
                                        </a>
                                    </div>
                                    <span
                                        class="material-symbols-outlined text-sm text-subtle-light dark:text-subtle-dark mx-1">chevron_right</span>
                                    <a class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark hover:text-foreground-light dark:hover:text-foreground-dark px-3 py-1.5 rounded-md"
                                        href="#">
                                        <span class="material-symbols-outlined text-sm">compare_arrows</span>
                                        <span class="font-medium">Compare</span>
                                    </a>
                                    <span
                                        class="material-symbols-outlined text-sm text-subtle-light dark:text-subtle-dark mx-1">chevron_right</span>
                                    <a class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark hover:text-foreground-light dark:hover:text-foreground-dark px-3 py-1.5 rounded-md"
                                        href="#">
                                        <span class="material-symbols-outlined text-sm">storefront</span>
                                        <span class="font-medium">Find a Store</span>
                                    </a>
                                </nav>
                                <div class="relative group ml-4">
                                    <button
                                        class="flex items-center gap-1 text-xs font-medium text-subtle-light dark:text-subtle-dark hover:text-foreground-light dark:hover:text-foreground-dark">
                                        <span>Content Hub</span>
                                        <span class="material-symbols-outlined text-sm">expand_more</span>
                                    </button>
                                    <div
                                        class="absolute hidden group-hover:block left-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-border-light dark:border-border-dark rounded-md shadow-lg py-1">
                                        <a class="flex items-center gap-2 px-4 py-2 text-xs text-foreground-light dark:text-foreground-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                                            href="#">
                                            <span class="material-symbols-outlined text-sm">article</span>
                                            <span>Articles</span>
                                        </a>
                                        <a class="flex items-center gap-2 px-4 py-2 text-xs text-foreground-light dark:text-foreground-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                                            href="#">
                                            <span class="material-symbols-outlined text-sm">storage</span>
                                            <span>Spec Library</span>
                                        </a>
                                        <a class="flex items-center gap-2 px-4 py-2 text-xs text-foreground-light dark:text-foreground-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                                            href="#">
                                            <span class="material-symbols-outlined text-sm">tune</span>
                                            <span>Feature Library</span>
                                        </a>
                                    </div>
                                </div>
                                <div class="border-l border-border-light dark:border-border-dark h-6 mx-4"></div>
                                <div class="flex items-center gap-3">
                                    <div class="relative">
                                        <button
                                            class="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-md text-xs font-medium text-foreground-light dark:text-foreground-dark">
                                            <span class="material-symbols-outlined text-sm">smartphone</span>
                                            <span>Mobile Devices</span>
                                            <span class="material-symbols-outlined text-sm">expand_more</span>
                                        </button>
                                    </div>
                                    <button
                                        class="text-subtle-light dark:text-subtle-dark hover:text-foreground-light dark:hover:text-foreground-dark">
                                        <i class="size-5" data-lucide="bolt"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <div class="size-10 rounded-full bg-cover bg-center filter grayscale"
                                style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCheZHBBYJbii_w6h8YhrBUiS0PsR26SEF-i8s9uUbBABk1ikRluqJAs0wgfw1PwYnolUWXquPlBHkIA0pa87QFk4RAEMWozV2qQenslHIMiohTctpZS3ggfWHEmYUkaHKG02otGQsUo0ACfZbUR0KcVpI43WFIFD-PQIK1A3P1OyfN5-wLqkM-CtGKna6BP_dTKLeKduxz9WdD4mznwevbqHUBQeqRJSQBotgopCKs3VtzR9cEN5efiJcRar7rxAiFgccTDEaYvs5a");'>
                            </div>
                        </div>
                    </div>
                </header>
                <main class="container mx-auto px-6 py-8 flex-grow">
                </main>
                <footer class="bg-white dark:bg-background-dark border-t border-border-light dark:border-border-dark mt-auto">
                    <div class="container mx-auto px-6 py-12">
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                            <div class="flex flex-col">
                                <div class="flex items-center gap-2 mb-4">
                                    <svg class="text-primary size-6" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z"
                                            fill="currentColor"></path>
                                    </svg>
                                    <h2 class="text-lg font-bold text-foreground-light dark:text-foreground-dark">ReviewDale</h2>
                                </div>
                                <p class="text-sm text-subtle-light dark:text-subtle-dark">Your Intelligent Shopping Assistant</p>
                                <div class="mt-6 flex space-x-4">
                                    <a class="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary" href="#"><i
                                        class="size-5" data-lucide="twitter"></i></a>
                                    <a class="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary" href="#"><i
                                        class="size-5" data-lucide="facebook"></i></a>
                                    <a class="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary" href="#"><i
                                        class="size-5" data-lucide="instagram"></i></a>
                                </div>
                            </div>
                            <div>
                                <h3 class="font-bold text-foreground-light dark:text-foreground-dark mb-4">ReviewDale</h3>
                                <ul class="space-y-3 text-sm">
                                    <li>
                                        <a class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"
                                            href="#">
                                            <svg class="reviewdale-icon" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z"
                                                    fill="currentColor"></path>
                                            </svg>
                                            <span>About</span>
                                        </a>
                                    </li>
                                    <li><a
                                        class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"
                                        href="#"><i class="size-4" data-lucide="hand-heart"></i> <span>Help Center</span></a></li>
                                    <li><a
                                        class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"
                                        href="#"><i class="size-4" data-lucide="bug"></i> <span>Report a Bug</span></a></li>
                                    <li><a
                                        class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"
                                        href="#"><i class="size-4" data-lucide="grid-2x2-plus"></i> <span>Request a Feature</span></a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 class="font-bold text-foreground-light dark:text-foreground-dark mb-4">Corporate</h3>
                                <ul class="space-y-3 text-sm">
                                    <li><a class="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"
                                        href="#">Home</a></li>
                                    <li><a class="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"
                                        href="#">Community Guidelines</a></li>
                                    <li><a class="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"
                                        href="#">Privacy Policy</a></li>
                                    <li><a class="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"
                                        href="#">Terms of Service</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 class="font-bold text-foreground-light dark:text-foreground-dark mb-4">Contact</h3>
                                <ul class="space-y-3 text-sm">
                                    <li class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark">
                                        <i class="size-4" data-lucide="mail"></i>
                                        <a class="hover:text-primary dark:hover:text-primary"
                                            href="mailto:support@reviewdale.com">support@reviewdale.com</a>
                                    </li>
                                    <li class="flex items-center gap-2 text-subtle-light dark:text-subtle-dark">
                                        <i class="size-4" data-lucide="phone"></i>
                                        <span>1-800-555-0199</span>
                                    </li>
                                    <li class="flex items-start gap-2 text-subtle-light dark:text-subtle-dark">
                                        <i class="size-4 mt-1" data-lucide="map-pin"></i>
                                        <span>123 Tech Avenue<br />Innovate City, CA 90210</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div
                            class="mt-12 pt-8 border-t border-border-light dark:border-border-dark text-center text-xs text-subtle-light dark:text-subtle-dark">
                            <p>© 2024 ReviewDale, Inc. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
            <script>
                lucide.createIcons();
            </script>
        </body>
    )
}

export default Test



