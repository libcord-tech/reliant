(async () =>
{
    /* Every button with class "ajaxbutton" indicates that the button makes a request to
     * the NS server. The "makeAjaxQuery" function will disable these buttons when a request
     * starts and will only be re-enabled once a complete response has been received from the
     * NS server in order to comply with rule "4. Avoid Simultaneous Requests".
     */
    const pageContent: string = `
<!DOCTYPE html>
<html lang="en">
    <head>
        <title>Reliant</title>
        <meta charset="utf-8">
    </head>
    <body style="background-repeat: no-repeat; background-size: cover;">
        <div id="container">
            <div id="group-2">
                <!-- Switchers -->
                <div id="switchers-container">
                    <span class="header">Switchers Left</span>
                    <span class="information" id="num-switchers">0</span>
                </div>
                <div id="load-time-container">
                    <span class="subheader">Load Time</span>
                    <span class="information" id="load-time"></span>
                </div>
                <!-- Current WA Nation -->
                <div id="current-wa-nation-container">
                    <div class="buttonblock">
                        <input type="button" class="ajaxbutton" id="update-localid" value="Update Localid">
                        <input type="button" class="ajaxbutton" id="update-wa-status" value="Update">
                    </div>
                    <span id="current-wa-nation-header" class="header">Current WA Nation</span>
                    <div class="buttonblock">
                        <input type="button" id="resign" value="Resign" class="ajaxbutton">
                        <input type="button" id="admit" value="Admit on Next Switcher" class="ajaxbutton">
                    </div>
                    <span id="current-wa-nation" class="information">N/A</span>
                </div>
                <!-- Status -->
                <div id="status-container">
                    <span id="status-header" class="header">Status</span>
                    <span id="status" class="information">N/A</span>
                </div>
                <!-- Current Region -->
                <div id="current-region-container">
                    <span id="current-region-header" class="header">Current Region</span>
                    <span id="current-region" class="information">N/A</span>
                    <span class="subheader">WA Delegate</span>
                    <span class="information" id="wa-delegate">N/A</span>
                    <span class="subheader">Last WA Update</span>
                    <span class="information" id="last-wa-update">N/A</span>
                    <input type="button" class="ajaxbutton" id="update-region-status" value="Update">
                    <input type="button" class="ajaxbutton" id="check-current-region" value="Check Current Region">
                    <input type="hidden" id="delegate-nation" value="N/A">
                    <input type="button" class="ajaxbutton" id="endorse-delegate" value="Endorse Delegate">
                    <input type="button" id="copy-win" value="Copy Win">
                    <input type="button" id="copy-orders" value="Copy Orders">
                    <input type="button" id="open-region" value="Open">
                </div>
                <!-- Current Region Happenings -->
                <div id="current-region-happenings-container">
                    <span class="header">Region Happenings</span>
                    <ul class="information" id="region-happenings">
                    </ul>
                </div>
            </div>
            <div id="group-5">
                <!-- Chasing -->
                <div id="chasing-container">
                    <span id="chasing-header" class="header">Chasing</span>
                    <span class="subheader">JP</span>
                    <input type="button" id="move-to-jp" value="Move to JP" class="ajaxbutton">
                    <span class="subheader">Chase</span>
                    <input type="button" id="chasing-button" value="Refresh" class="ajaxbutton">
                    <span class="subheader occupation-mode-toggle">Occupation Mode</span>
                    <span class="information occupation-mode-toggle" id="occupation-status">Disabled</span>
                    <span class="subheader occupation-mode-toggle">Sequence</span>
                    <span class="information occupation-mode-toggle" id="occupation-sequence">Ready</span>
                </div>
                <!-- Reports Container -->
                <div id="reports-container">
                    <span class="header">Reports</span>
                    <span id="sse-status" style="float: right; font-size: 0.9em; color: #999;">⚪ Connecting...</span>
                    <label for="set-sse-timeout">Timeout (seconds)</label>
                    <input type="text" id="sse-timeout-value">
                    <input type="button" id="set-sse-timeout" value="Set">
                    (<span id="reports-time"></span>)
                    <ul id="reports" class="information">
                    </ul>
                </div>
            </div>
            <div id="group-3">
                <!-- Endorsing -->
                <div id="endorse-container">
                    <span id="endorse-header" class="header">Endorse</span>
                    <div class="buttonblock">
                        <input type="button" id="refresh-endorse" value="Refresh" class="ajaxbutton">
                    </div>
                    <ul class="information" id="nations-to-endorse">
                    </ul>
                </div>
                <!-- Dossier -->
                <div id="dossier-container">
                    <span id="dossier-header" class="header">Dossier</span>
                    <div class="buttonblock">
                        <input type="button" id="refresh-dossier" value="Refresh" class="ajaxbutton">
                        <label for="raider-jp">Raider Jump Point</label>
                        <input type="text" id="raider-jp">
                        <input type="button" id="set-raider-jp" value="Set">
                    </div>
                    <ul class="information" id="nations-to-dossier">
                    </ul>
                </div>
            </div>
            <div id="group-4">
                <!-- JP Happenings -->
                <div id="jp-happenings-container">
                    <span class="header">JP Happenings</span>
                    <ul class="information" id="jp-happenings">
                    </ul>
                </div>
                <!-- Raider Happenings -->
                <div id="raider-happenings-container">
                    <span class="header">Raider Happenings</span>
                    <ul class="information" id="raider-happenings">
                    </ul>
                </div>
            </div>
            <div id="group-6">
                <!-- Did I Update? -->
                <div id="did-i-update-container">
                    <span class="header">Did I Update?</span>
                    <input type="button" class="ajaxbutton" id="check-if-updated" value="Did I Update?">
                    <div class="information">
                        <ul id="did-i-update">
                        </ul>
                    </div>
                </div>
                <!-- World Happenings-->
                <div id="world-happenings-container">
                    <span class="header" id="world-happenings-header">World Happenings</span>
                    <input type="button" class="ajaxbutton" id="update-world-happenings" value="Update">
                    <input type="button" id="track-world-members" value="Track Admits">
                    <ul class="information" id="world-happenings">
                    </ul>
                </div>
            </div>
        </div>
    </body>
</html>
`;

    // Initiate SSE connection
    const raiderJp = await getStorageValue('raiderjp');
    // const eventSource = new EventSource(`/api/move+member+endo+region:${raiderJp}`);

    // Types for our event data
    interface EventData {
        time: string;
        id: string;
        str: string;
        buckets: string[];
    }

// Interface for our event patterns
    interface EventPattern {
        regex: RegExp;
        format: (matches: RegExpMatchArray, buckets: string[]) => string;
        filter: (matches: RegExpMatchArray, buckets: string[], currentWA: string, trackedNations: string[]) => Promise<boolean>;
        // Add optional handler for additional processing
        handler?: (matches: RegExpMatchArray, matchesFilter: boolean, buckets: string[], currentWA: string) => void;
    }

    const extractRegion = (buckets: string[]): string => {
        for (const bucket of buckets) {
            if (bucket.startsWith("region:"))
                return bucket.slice(7);
        }
        return "[unknown]";
    }

    // Track timeout for updated nation highlighting
    let updHighlightTimeout: number | null = null;

    // List of nations we want to endorse while in the same region
    let friendlyWAs: Record<string, string> = {};

    // Event patterns configuration
    const eventPatterns: Record<string, EventPattern> = {
        RELOCATION: {
            regex: /@@([^@]+)@@ relocated from %%([^%]+)%% to %%([^%]+)%%/,
            format: (matches, _) => formatLink(matches[1], 'nation') +
                ` moved from ${formatLink(matches[2], 'region')} to ${formatLink(matches[3], 'region')}`,
            filter: async (matches, _, currentWA, trackedNations) => {
                if (matches[1] == currentWA)
                    return true;
                if (trackedNations.indexOf(matches[1]) !== -1) {
                    const movesHidden = await getStorageValue('movesHidden') || false;
                    if (movesHidden) {
                        const dossierKeywords: string[] = await getStorageValue('dossierkeywords') || [];
                        const doNotMove: string[] = await getStorageValue('blockedregions') || [];

                        if (dossierKeywords.length &&
                                (dossierKeywords.every((keyword) => matches[1].indexOf(keyword) === -1))) {
                            return false;
                        }
                        if (doNotMove.indexOf(canonicalize(matches[2])) !== -1) {
                            return false;
                        }
                    }
                    return true;
                }
                return false;
            },
            handler: async (matches, matchesFilter, _, currentWA) => {
                // (document.querySelector('#chasing-button') as HTMLInputElement).setAttribute('data-moveregion', matches[3]);
                if (matchesFilter) await playMoveSuccessSound();

                if (Object.keys(friendlyWAs).includes(matches[1])) {
                    friendlyWAs[matches[1]] = matches[3]; // Update region
                    await updateEndorsableNations();
                }
            }
        },
        ADMISSION: {
            regex: /@@([^@]+)@@ was admitted to the World Assembly/,
            format: (matches, buckets) => `${formatLink(matches[1], 'nation')} was admitted to the World Assembly in ${formatLink(extractRegion(buckets), 'region')}`,
            filter: async (matches, buckets, currentWA, trackedNations) => {
                if (matches[1] == currentWA || trackedNations.indexOf(matches[1]) !== -1)
                    return true;
                const trackWorldMembers: boolean = await getStorageValue('trackworldmembers') || false;
                const admitsHidden = await getStorageValue('admitsHidden') || false;
                if (trackWorldMembers) {
                    if (admitsHidden) {
                        const dossierKeywords: string[] = await getStorageValue('dossierkeywords') || [];
                        const doNotMove: string[] = await getStorageValue('blockedregions') || [];

                        if (dossierKeywords.length &&
                                (dossierKeywords.every((keyword) => matches[1].indexOf(keyword) === -1))) {
                            return false;
                        }
                        if (doNotMove.indexOf(canonicalize(extractRegion(buckets))) !== -1) {
                            return false;
                        }
                    }
                    return true;
                }
                return false;
            },
            handler: async (matches, _, buckets, currentWA) => {
                const region = canonicalize(extractRegion(buckets));
                const jumpPoint = await getStorageValue('jumppoint') || 'eta';
                const switchers: string[] = (await getStorageValue('switchers') || []).map((s: Switcher) => s.name);

                if (region === jumpPoint && matches[1] !== currentWA && !switchers.includes(matches[1])) {
                    friendlyWAs[matches[1]] = region; // Add nation to endorse
                    await updateEndorsableNations();
                }
            }
        },
        ENDORSEMENT: {
            regex: /@@([^@]+)@@ endorsed @@([^@]+)@@/,
            format: (matches, _) => `${formatLink(matches[1], 'nation')} endorsed ${formatLink(matches[2], 'nation')}`,
            filter: async (matches, _, currentWA, trackedNations) => {
                if (matches[1] == currentWA || matches[2] == currentWA) {
                    const selfEndosHidden = await getStorageValue('selfEndosHidden') || false;
                    return !selfEndosHidden;
                }
                if (trackedNations.indexOf(matches[1]) !== -1 || trackedNations.indexOf(matches[2]) !== -1) {
                    const otherEndosHidden = await getStorageValue('otherEndosHidden') || false;
                    return !otherEndosHidden;
                }
                return false;
            },
        },
        WITHDRAW_ENDORSEMENT: {
            regex: /@@([^@]+)@@ withdrew its endorsement from @@([^@]+)@@/,
            format: (matches, _) => `${formatLink(matches[1], 'nation')} withdrew its endorsement from ${formatLink(matches[2], 'nation')}`,
            filter: async (matches, _, currentWA, trackedNations) => {
                return matches[1] == currentWA 
                    || trackedNations.indexOf(matches[1]) !== -1
                    || matches[2] == currentWA
                    || trackedNations.indexOf(matches[2]) !== -1;
            },
        },
        RESIGN_WA: {
            regex: /@@([^@]+)@@ resigned from the World Assembly/,
            format: (matches, _) => `${formatLink(matches[1], 'nation')} resigned from the World Assembly`,
            filter: async (matches, _, currentWA, trackedNations) => {
                const trackWorldMembers: boolean = await getStorageValue('trackworldmembers') || false;
                return trackWorldMembers || matches[1] == currentWA || trackedNations.indexOf(matches[1]) !== -1;
            },
            handler: async (matches, _m, _b, _c) => {
                if (Object.keys(friendlyWAs).includes(matches[1])) {
                    delete friendlyWAs[matches[1]];
                    await updateEndorsableNations();
                }
            }
        },
        INFLUENCE: {
            regex: /@@([^@]+)@@'s influence in %%([^@]+)%% rose from "[^@]+" to "[^@]+"/,
            format: (matches, _) => `${formatLink(matches[1], 'nation')} updated in ${formatLink(matches[2], 'region')}`,
            filter: async (matches, _, currentWA, trackedNations) => {
                return matches[1] == currentWA || trackedNations.indexOf(matches[1]) !== -1;
            },
            handler: async (matches) => {
                // Check if this is the current WA nation updating
                const updatedNation = matches[1];
                const currentWA = await getStorageValue('currentwa');
                if (currentWA && canonicalize(updatedNation) === canonicalize(currentWA)) {
                    // Highlight the current WA nation element
                    const currentWAElement = document.querySelector('#current-wa-nation');
                    if (currentWAElement) {
                        // Remove any existing highlights first
                        currentWAElement.classList.remove('highlight-active', 'highlight-na');
                        // Add red pulse animation
                        currentWAElement.classList.add('highlight-update');
                        // After animation, switch to green highlight
                        updHighlightTimeout = setTimeout(() => {
                            currentWAElement.classList.remove('highlight-update');
                            currentWAElement.classList.add('highlight-active');
                        }, 2000); // Match the pulse animation duration
                    }
                }
            }
        },
        WA_DELEGATE: {
            regex: /@@([^@]+)@@ became WA Delegate of %%([^%]+)%%/,
            format: (matches, _) => `${formatLink(matches[1], 'nation')} became WA Delegate of ${formatLink(matches[2], 'region')}`,
            filter: async (matches, _, currentWA, trackedNations) => {
                return matches[1] == currentWA || trackedNations.indexOf(matches[1]) !== -1;
            },
        }
    };

// Helper function to create links
    const formatLink = (text: string, type: 'nation' | 'region'): string => {
        return `<a href="/${type}=${text}">${text}</a>`;
    };
    
    // Track timeout for N/A highlighting
    let naHighlightTimeout: number | null = null;
    
    // Helper function to handle WA nation display highlighting
    const updateWANationDisplay = (element: HTMLSpanElement, value: string): void => {
        element.innerHTML = value;
        
        // Clear any existing timeout
        if (naHighlightTimeout) {
            clearTimeout(naHighlightTimeout);
            naHighlightTimeout = null;
        }

        if (updHighlightTimeout) {
            clearTimeout(updHighlightTimeout);
            updHighlightTimeout = null;
        }
        
        // Remove all highlight classes first
        element.classList.remove('highlight-update', 'highlight-na', 'highlight-active');
        
        // Add highlight-na class if value is N/A, but with a 5-second delay
        if (value === 'N/A' || !value) {
            naHighlightTimeout = setTimeout(() => {
                // Check if the value is still N/A after the delay
                if (element.innerHTML === 'N/A' || !element.innerHTML) {
                    element.classList.add('highlight-na');
                }
            }, 5000);
        }
    };

// Helper function to append report
    const appendReport = (content: string): HTMLLIElement => {
        const reportsElement = document.querySelector('#reports');
        if (reportsElement) {
            const liElement = document.createElement('li');
            liElement.innerHTML = content;
            reportsElement.prepend(liElement);
            return liElement;
        }
    };

// Main event handler
    const handleEventMessage = async (event: MessageEvent): Promise<void> => {
        try {
            const data = JSON.parse(event.data) as EventData;
            const currentWA = await getStorageValue('currentwa');
            const trackedNations: string[] = (await getStorageValue('trackednations')) || [];

            // Try each pattern until we find a match
            for (const pattern of Object.values(eventPatterns)) {
                const match = data.str.match(pattern.regex);
                if (match) {
                    const matchesFilter = await pattern.filter(match, data.buckets, currentWA, trackedNations);
                    // Move region handler
                    if (pattern.handler)
                        pattern.handler(match, matchesFilter, data.buckets, currentWA);
                    if (!matchesFilter)
                        return;
                    const reportElement = appendReport(pattern.format(match, data.buckets));
                    const sseTimeout = Number(await getStorageValue('ssetimeout')) * 1000;
                    if (sseTimeout) {
                        setTimeout(() => {
                            document.querySelector('#reports').removeChild(reportElement);
                        }, sseTimeout);
                    } else {
                        // Arbitrary default timeout
                        setTimeout(() => {
                            document.querySelector('#reports').removeChild(reportElement);
                        }, 10000);
                    }
                    return;
                }
            }

            // Log unmatched patterns for debugging
            console.log('Unmatched event:', data.str);
        } catch (error) {
            console.error('Error processing event:', error);
        }
    };

    // SSE connection management variables
    let eventSource: EventSource;
    let sseReconnectTimeout: number | null = null;
    let sseReconnectDelay = 1000; // Start with 1 second delay
    let sseConnectionRetries = 0;
    const MAX_SSE_RETRIES = 5;
    const SSE_DEBOUNCE_DELAY = 2000; // 2 second debounce for reconnections
    
    // Helper function to create SSE connection with retry logic
    function createSSEConnection(url: string): void {
        // Close existing connection if any
        if (eventSource && eventSource.readyState !== EventSource.CLOSED) {
            eventSource.close();
        }
        
        eventSource = new EventSource(url);
        eventSource.onmessage = handleEventMessage;
        
        eventSource.onopen = () => {
            console.log('SSE connection opened');
            // Reset retry counters on successful connection
            sseConnectionRetries = 0;
            sseReconnectDelay = 1000;
            
            // Update SSE status indicator
            const sseStatusElement = document.querySelector('#sse-status') as HTMLSpanElement;
            if (sseStatusElement) {
                sseStatusElement.innerHTML = '🟢 Connected';
                sseStatusElement.style.color = '#4CAF50';
            }
            
            // Clear any error status
            const currentStatus = status.innerHTML;
            if (currentStatus.includes('SSE connection') || currentStatus.includes('Retrying')) {
                status.innerHTML = 'Connected to live updates.';
            }
        };
        
        eventSource.onerror = (error) => {
            console.error('SSE connection error:', error);
            
            // Update SSE status indicator
            const sseStatusElement = document.querySelector('#sse-status') as HTMLSpanElement;
            if (sseStatusElement) {
                sseStatusElement.innerHTML = '🔴 Disconnected';
                sseStatusElement.style.color = '#f44336';
            }
            
            // Check if connection is closed (likely due to 429 or network error)
            if (eventSource.readyState === EventSource.CLOSED) {
                if (sseConnectionRetries < MAX_SSE_RETRIES) {
                    sseConnectionRetries++;
                    // Exponential backoff: 1s, 2s, 4s, 8s, 16s, max 30s
                    const delay = Math.min(sseReconnectDelay * Math.pow(2, sseConnectionRetries - 1), 30000);
                    
                    console.log(`SSE connection failed. Retrying in ${delay/1000}s (attempt ${sseConnectionRetries}/${MAX_SSE_RETRIES})`);
                    
                    // Update status indicator with retry info
                    if (sseStatusElement) {
                        sseStatusElement.innerHTML = `🟡 Retry in ${delay/1000}s`;
                        sseStatusElement.style.color = '#FFC107';
                    }
                    
                    // Only show status if it's taking longer than expected
                    if (sseConnectionRetries > 1) {
                        status.innerHTML = `Reconnecting to updates in ${delay/1000}s...`;
                    }
                    
                    setTimeout(() => {
                        console.log(`Retrying SSE connection (attempt ${sseConnectionRetries})`);
                        if (sseStatusElement) {
                            sseStatusElement.innerHTML = '🟠 Reconnecting...';
                            sseStatusElement.style.color = '#FF9800';
                        }
                        createSSEConnection(url);
                    }, delay);
                } else {
                    status.innerHTML = 'Connection limit reached. Wait 30s before tracking more nations.';
                    if (sseStatusElement) {
                        sseStatusElement.innerHTML = '⏸️ Rate limited';
                        sseStatusElement.style.color = '#9E9E9E';
                    }
                    // Reset after 30 seconds
                    setTimeout(() => {
                        sseConnectionRetries = 0;
                        createSSEConnection(url);
                    }, 30000);
                }
            }
        };
        
        console.log(`New SSE url: ${url}`);
    }

    // Set up initial event source
    if (typeof EventSource !== 'undefined') {
        const url = `/api/move+member+change+endo`;
        createSSEConnection(url);
    } else {
        console.error('EventSource is not supported in this browser');
    }

    document.open();
    document.write(pageContent);
    document.close();

    chrome.storage.local.get('background', async (result) => {
        if(result.background !== undefined) {
            var body = (document.querySelector('body') as HTMLBodyElement);
            body.style.backgroundImage = `url("${result.background}")`;
        }
    });

    await dieIfNoUserAgent();

    let notyf = new Notyf({
        duration: 3000,
        position: {
            x: 'right',
            y: 'top'
        }
    });

    /*
     * Dynamic Information
     */

    const status: HTMLSpanElement = document.querySelector('#status');
    const currentWANation: HTMLSpanElement = document.querySelector('#current-wa-nation');
    const nationsToEndorse: HTMLUListElement = document.querySelector('#nations-to-endorse');
    const nationsToDossier: HTMLUListElement = document.querySelector('#nations-to-dossier');
    const currentRegion: HTMLSpanElement = document.querySelector('#current-region');
    const didIUpdate: HTMLUListElement = document.querySelector('#did-i-update');
    const reports: HTMLUListElement = document.querySelector('#reports');
    const regionHappenings: HTMLUListElement = document.querySelector('#region-happenings');
    const worldHappenings: HTMLUListElement = document.querySelector('#world-happenings');
    const reportsTime: HTMLSpanElement = document.querySelector('#reports-time');

    /*
     * Things to keep track of
     */

    let nationsTracked: string[] = await getStorageValue('trackednations') || [];
    let nationsEndorsed: string[] = [];
    let moveCounts: object = {};
    let lastMoveSoundTime: number = 0;
    let firstEndorseRefresh: boolean = true;
    let endorseRefreshLocked: boolean = false;

    /*
     * Helpers
     */

    async function updateEndorsableNations(): Promise<void>
    {
        // Currently endorsing a nation (or refreshing the endorsement list, 
        // if this is the first time clicking the Refresh button)
        if (endorseRefreshLocked) return;

        let region = currentRegion.innerHTML;
        if (region === "N/A")
            region = await getStorageValue("jumppoint") || "eta";

        const currentWA: string = await getStorageValue('currentwa');

        const matchingNations: string[] = Object.entries(friendlyWAs).filter(([n, r]) => {
            return !nationsEndorsed.includes(n) && region === r && n !== currentWA;
        }).map(([nation, _]) => nation);

        nationsToEndorse.innerHTML = "";

        for (const nationName of matchingNations) {
            function onEndorseClick(e: MouseEvent)
            {
                chrome.storage.local.get('localid', async (localidresult) =>
                {
                    if ((e.target as HTMLInputElement).getAttribute('data-updatedlocalid') === '1') {
                        endorseRefreshLocked = true;
                        const localId = localidresult.localid;
                        let formData = new FormData();
                        formData.set('nation', nationName);
                        formData.set('localid', localId);
                        formData.set('action', 'endorse');
                        let endorseResponse = await makeAjaxQuery('/cgi-bin/endorse.cgi', 'POST', formData);
                        if (endorseResponse.indexOf('Failed security check.') !== -1) {
                            status.innerHTML = `Failed to endorse ${nationName}.`;
                            (e.target as HTMLInputElement).setAttribute('data-updatedlocalid', '0');
                        }
                        else if (endorseResponse.indexOf('Both nations must reside in the same region') !== -1) {
                            status.innerHTML = `Failed to endorse ${nationName} (different region).`;
                            (e.target as HTMLInputElement).setAttribute('data-clicked', '1');
                        }
                        else {
                            (e.target as HTMLInputElement).setAttribute('data-clicked', '1');
                            status.innerHTML = `Endorsed ${nationName}.`;
                            nationsEndorsed.push(nationName);
                        }
                        endorseRefreshLocked = false;
                        await updateEndorsableNations();
                    }
                    else {
                        (document.querySelector('#update-localid') as HTMLInputElement).click();
                        (e.target as HTMLInputElement).setAttribute('data-updatedlocalid', '1');
                    }
                });
            }

            let endorseButton: HTMLInputElement = document.createElement('input');
            endorseButton.setAttribute('type', 'button');
            endorseButton.setAttribute('data-clicked', '0');
            endorseButton.setAttribute('class', 'ajaxbutton endorse');
            endorseButton.setAttribute('value', `Endorse ${pretty(nationName)}`);
            endorseButton.setAttribute('data-endorsenation', nationName);
            endorseButton.setAttribute('data-updatedlocalid', '1');
            endorseButton.addEventListener('click', onEndorseClick);
            let endorseLi = document.createElement('li');
            endorseLi.appendChild(endorseButton);
            nationsToEndorse.appendChild(endorseLi);
        }
    }

    async function manualLocalIdUpdate(e: MouseEvent): Promise<void>
    {
        freshlyAdmitted = false;
        console.log('manually updating localid');
        let response = await makeAjaxQuery('/region=rwby', 'GET');
        getLocalId(response);
        status.innerHTML = 'Updated localid.';
        // reset buttons
        (document.querySelector('#move-to-jp') as HTMLInputElement).value = 'Move to JP';
        (document.querySelector('#chasing-button') as HTMLInputElement).value = 'Refresh';
    }

    async function manualChkUpdate(e: MouseEvent): Promise<void>
    {
        let response = await makeAjaxQuery('/page=un', 'GET');
        getChk(response);
        // while we're getting the chk, we may as well check the current nation too
        let nationNameRegex = new RegExp('data-nname="([A-Za-z0-9_-]+?)">');
        let regionNameRegex = new RegExp('<li id="panelregionbar"><a href="region=([A-Za-z0-9_-]+?)">')
        await setStorageValue('currentwa', nationNameRegex.exec(response)[1]);
        currentRegion.innerHTML = regionNameRegex.exec(response)[1];
        await updateEndorsableNations();
    }

    async function playMoveSuccessSound(): Promise<void>
    {
        try {
            // Debounce logic: only play if enough time has passed since last play
            const currentTime = Date.now();
            const debounceDelay = 2000; // 2 seconds
            
            if (currentTime - lastMoveSoundTime < debounceDelay) {
                return; // Skip playing sound if within debounce window
            }
            
            const soundEnabled = await getStorageValue('moveSoundEnabled');
            if (soundEnabled !== false) { // Default to true if not set
                const volumePercentage = await getStorageValue('moveSoundVolume') || 50;
                
                // Check for custom sound first
                const customSound = await getStorageValue('customMoveSound');
                let audioSrc: string;
                
                if (customSound) {
                    audioSrc = customSound; // Use custom sound data URL
                } else {
                    audioSrc = chrome.runtime.getURL('audio/move-success.wav'); // Use default sound
                }
                
                const audio = new Audio(audioSrc);
                audio.volume = volumePercentage / 100; // Convert percentage to 0-1 range
                await audio.play();
                
                // Update the last play time after successfully playing
                lastMoveSoundTime = currentTime;
            }
        } catch (error) {
            console.log('Failed to play move success sound:', error);
        }
    }

    /*
     * Event Handlers
     */

    function resignWA(e: MouseEvent): void
    {
        chrome.storage.local.get('chk', async (result) =>
        {
            const currentWa = await getStorageValue('currentwa');
            const chk = result.chk;
            let formData = new FormData();
            formData.set('action', 'leave_UN');
            formData.set('chk', chk);
            const response = await makeAjaxQuery('/page=UN_status', 'POST', formData);
            if (response.indexOf('You inform the World Assembly that') !== -1) {
                freshlyAdmitted = false;
                status.innerHTML = `Resigned from the WA on ${currentWa}.`;
                await setStorageValue('currentwa', '');
                nationsTracked = [];
                await setStorageValue('trackednations', []);
                // Remove green highlight when resigning
                currentWANation.classList.remove('highlight-active', 'highlight-update');
            }
        });
    }

    function admitWA(e: MouseEvent): void
    {
        chrome.storage.local.get('switchers', async (result) =>
        {
            // storedswitchers is a list of nation, appid objects
            (document.querySelector('#chasing-button') as HTMLInputElement).value = 'Refresh';
            (document.querySelector('#move-to-jp') as HTMLInputElement).value = 'Move to JP';
            currentRegion.innerHTML = 'N/A';
            document.querySelector('#wa-delegate').innerHTML = 'N/A';
            document.querySelector('#last-wa-update').innerHTML = 'N/A';
            nationsToEndorse.innerHTML = '';
            nationsToDossier.innerHTML = '';

            let storedSwitchers: Switcher[] = result.switchers;
            if (typeof storedSwitchers === 'undefined')
                status.innerHTML = 'No switchers stored.';
            let formData = new FormData();
            formData.set('nation', storedSwitchers[0].name);
            formData.set('appid', storedSwitchers[0].appid);
            let response = await makeAjaxQuery('/cgi-bin/join_un.cgi', 'POST', formData, true);
            if (response.indexOf('Welcome to the World Assembly, new member') !== -1) {
                freshlyAdmitted = true;
                status.innerHTML = `Admitted to the WA on ${storedSwitchers[0].name}.`;
                await chrome.storage.local.set({'currentwa': storedSwitchers[0].name});
                nationsEndorsed = [];
                nationsTracked = [];
                await chrome.storage.local.set({ trackednations: [] });
                getChk(response);
                storedSwitchers.shift();
                await updateEndorsableNations();
            }
            else if (response.indexOf('Another WA member nation is currently using the same email address') !== -1)
                status.innerHTML = `Error admitting to the WA on ${storedSwitchers[0].name} (nation already in WA).`;
            else {
                status.innerHTML = `Error admitting to the WA on ${storedSwitchers[0].name} (invalid application).`;
                storedSwitchers.shift();
            }
            chrome.storage.local.set({'switchers': storedSwitchers});
        });
    }

    async function refreshEndorse(e: MouseEvent): Promise<void>
    {
        if (!firstEndorseRefresh) {
            endorseRefreshLocked = false;
            await updateEndorsableNations();
            return;
        }

        const clickedButton = e.target as HTMLInputElement;
        const jpHappenings = document.querySelector('#jp-happenings');
        nationsToEndorse.innerHTML = '';
        jpHappenings.innerHTML = '';
        endorseRefreshLocked = true;
        chrome.storage.local.get(['jumppoint', 'endorsehappeningscount', 'currentwa', 'endorsekeywords'], async (result) =>
        {
            let endorseKeywords: string[] = [];
            if (result.endorsekeywords)
                endorseKeywords = result.endorsekeywords;
            const maxHappeningsCount = Number(result.endorsehappeningscount) || 10;
            const jumpPoint = result.jumppoint || 'eta';

            const apiResponse = await fetchWithRateLimit(`/cgi-bin/api.cgi?q=happenings;view=region.${jumpPoint};filter=move+member+endo`, {}, clickedButton);
            const apiText = await apiResponse.text();
            const happeningsObject = parseApiHappenings(apiText);
            const happeningsText = happeningsObject.text;
            const happeningsTimeStamps = happeningsObject.timestamps;
            const nationNameRegex = new RegExp('@@([A-Za-z0-9_-]+)@@');

            let resigned: string[] = [];
            let happeningsAdded: number = 0;
            for (let i = 0; i != happeningsText.length; i++) {
                // update the jp happenings at the same time so we don't have to make an extra query
                if (happeningsAdded < maxHappeningsCount) {
                    jpHappenings.innerHTML += `<li>${timeAgo(happeningsTimeStamps[i])}: ${formatApiString(happeningsText[i])}</li>`;
                    happeningsAdded++;
                }
                const nationNameMatch = nationNameRegex.exec(happeningsText[i]);
                const nationName = nationNameMatch[1];

                // don't allow us to endorse ourself
                if (canonicalize(nationName) === canonicalize(result.currentwa))
                    resigned.push(nationName);
                // don't allow us to endorse the same nation more than once per switch
                if (nationsEndorsed.indexOf(nationName) !== -1)
                    resigned.push(nationName);
                // Don't include nations that probably aren't in the WA
                if (happeningsText[i].indexOf('resigned from') !== -1)
                    resigned.push(nationName);
                // Only include nations with keywords
                if (endorseKeywords.length &&
                    (endorseKeywords.every((keyword) => nationName.indexOf(keyword) === -1))) {
                    resigned.push(nationName);
                }
                else if (happeningsText[i].indexOf('was admitted') !== -1) {
                    if (resigned.indexOf(nationName) === -1 
                        && !Object.keys(friendlyWAs).includes(canonicalize(nationName))) {
                        friendlyWAs[canonicalize(nationName)] = jumpPoint;
                    }
                }
            }

            endorseRefreshLocked = false;
            firstEndorseRefresh = false;
            await updateEndorsableNations();
        });
    }

    let potentialNationsToTrack = new Set<string>();

    function refreshDossier(e: MouseEvent): void
    {
        const clickedButton = e.target as HTMLInputElement;
        const raiderHappenings = document.querySelector('#raider-happenings');
        raiderHappenings.innerHTML = '';
        nationsToDossier.innerHTML = '';
        potentialNationsToTrack.clear();
        chrome.storage.local.get(['raiderjp', 'dossierhappeningscount', 'dossierkeywords'], async (result) =>
        {
            let dossierKeywords: string[] = [];
            if (result.dossierkeywords)
                dossierKeywords = result.dossierkeywords;
            const maxHappeningsCount = Number(result.dossierhappeningscount) || 10;
            const raiderJp = result.raiderjp;

            const apiResponse = await fetchWithRateLimit(`/cgi-bin/api.cgi?q=happenings;view=region.${raiderJp};filter=move+member+endo`, {}, clickedButton);
            const apiText = await apiResponse.text();
            const happeningsResponse = parseApiHappenings(apiText);
            const happeningsText = happeningsResponse.text;
            const happeningsTimestamps = happeningsResponse.timestamps;
            const nationNameRegex = new RegExp('@@([A-Za-z0-9_-]+)@@');

            let resigned: string[] = [];
            let happeningsAdded: number = 0;
            for (let i = 0; i != happeningsText.length; i++) {
                // update the raider jp happenings at the same time so we don't have to make an extra query (max 10)
                if (happeningsAdded < maxHappeningsCount) {
                    raiderHappenings.innerHTML += `<li>${timeAgo(happeningsTimestamps[i])}: ${formatApiString(happeningsText[i])}</li>`;
                    happeningsAdded++;
                }
                const nationNameMatch = nationNameRegex.exec(happeningsText[i]);
                const nationName = nationNameMatch[1];
                // don't let us dossier the same nation twice
                if (nationsTracked.indexOf(nationName) !== -1)
                    resigned.push(nationName);
                // Don't include nations that probably aren't in the WA
                if (happeningsText[i].indexOf('resigned from') !== -1)
                    resigned.push(nationName);
                if (dossierKeywords.length &&
                    (dossierKeywords.every((keyword) => nationName.indexOf(keyword) === -1))) {
                    resigned.push(nationName);
                }
                else if (happeningsText[i].indexOf('was admitted') !== -1) {
                    if (resigned.indexOf(nationName) === -1) {
                        async function onDossierClick(e: MouseEvent): Promise<void>
                        {
                            (e.target as HTMLInputElement).setAttribute('data-clicked', '1');
                            status.innerHTML = `Tracking ${nationName}`;
                            nationsTracked.push(nationName);
                            (e.target as HTMLInputElement).parentElement.removeChild(e.target as HTMLInputElement);
                            await setStorageValue('trackednations', nationsTracked);
                        }

                        if (!potentialNationsToTrack.has(nationName)) {
                            let dossierButton = document.createElement('input');
                            dossierButton.setAttribute('type', 'button');
                            dossierButton.setAttribute('class', 'ajaxbutton dossier');
                            // so our key doesn't click it more than once
                            dossierButton.setAttribute('data-clicked', '0');
                            dossierButton.setAttribute('value', `Track ${pretty(nationName)}`);
                            dossierButton.addEventListener('click', onDossierClick);
                            let dossierLi = document.createElement('li');
                            dossierLi.appendChild(dossierButton);
                            nationsToDossier.appendChild(dossierLi);
                        }
                        potentialNationsToTrack.add(nationName);
                    }
                }
            }
            
            // Add "Track All" button if there are multiple nations to track
            if (potentialNationsToTrack.size > 3) {
                const trackAllLi = document.createElement('li');
                trackAllLi.style.borderTop = '1px solid #333';
                trackAllLi.style.paddingTop = '5px';
                trackAllLi.style.marginTop = '5px';
                
                let trackAllButton = document.createElement('input');
                trackAllButton.setAttribute('type', 'button');
                trackAllButton.setAttribute('class', 'ajaxbutton');
                trackAllButton.setAttribute('value', `Track All ${potentialNationsToTrack.size} Nations`);
                trackAllButton.style.fontWeight = 'bold';
                
                trackAllButton.addEventListener('click', async () => {
                    // Filter out nations that are already tracked
                    const nationsToAdd = Array.from(potentialNationsToTrack)
                        .filter(nation => !nationsTracked.includes(nation));
                    
                    if (nationsToAdd.length > 0) {
                        // Add all nations at once
                        nationsTracked.push(...nationsToAdd);
                        await setStorageValue('trackednations', nationsTracked);
                        
                        // Clear the list
                        nationsToDossier.innerHTML = '';
                        potentialNationsToTrack.clear();
                        
                        // Show feedback
                        status.innerHTML = `Tracking ${nationsToAdd.length} nations. Live updates will start in ${SSE_DEBOUNCE_DELAY/1000} seconds.`;
                        notyf.success(`Added ${nationsToAdd.length} nations to tracking`);
                    } else {
                        status.innerHTML = 'All nations already being tracked.';
                    }
                });
                
                trackAllLi.appendChild(trackAllButton);
                // Add at the beginning of the list
                nationsToDossier.insertBefore(trackAllLi, nationsToDossier.firstChild);
            }
        });
    }

    function setRaiderJP(e: MouseEvent): void
    {
        const newRaiderJP = canonicalize((document.querySelector('#raider-jp') as HTMLInputElement).value);
        chrome.storage.local.set({'raiderjp': newRaiderJP});
        notyf.success(`Set raider JP to ${newRaiderJP}`);
        (document.querySelector('#raider-jp') as HTMLInputElement).value = '';
    }

    function moveToJP(e: MouseEvent): void
    {
        if ((e.target as HTMLInputElement).value == 'Move to JP') {
            chrome.storage.local.get('localid', (localidresult) =>
            {
                chrome.storage.local.get('jumppoint', async (jumppointresult) =>
                {
                    const localId = localidresult.localid;
                    const moveRegion = jumppointresult.jumppoint;
                    let formData = new FormData();
                    formData.set('localid', localId);
                    formData.set('region_name', moveRegion);
                    formData.set('move_region', '1');
                    let response = await makeAjaxQuery('/page=change_region', 'POST', formData);
                    if (response.indexOf('This request failed a security check.') !== -1)
                        status.innerHTML = `Failed to move to ${moveRegion}.`;
                    else {
                        status.innerHTML = `Moved to ${moveRegion}`;
                        currentRegion.innerHTML = moveRegion;
                        await updateEndorsableNations();
                    }
                    (e.target as HTMLInputElement).value = 'Update Localid';
                });
            });
        }
        else if ((e.target as HTMLInputElement).value == 'Update Localid') {
            manualLocalIdUpdate(e);
            (e.target as HTMLInputElement).value = 'Move to JP';
        }
    }

    async function fetchAdmittedRegion(element: HTMLLIElement): Promise<string | null> {
        const dossierKeywords: string[] = await getStorageValue('dossierkeywords') || [];

        const anchors = element.querySelectorAll<HTMLAnchorElement>('a');

        // Make sure we have at least 2 <a> tags
        if (anchors.length < 2) {
            return null; // Not enough anchors to match the pattern
        }

        // Ignore our own nation
        const admittedNation = anchors[0].textContent?.trim() ?? null;
        const myNation = document.querySelector('#current-wa-nation')?.textContent?.trim() ?? null;
        if (admittedNation === myNation) {
            return null;
        }

        // if dossier inclusion is on and nation is not covered by it, skip
        if (dossierKeywords.length &&
                (dossierKeywords.every((keyword) => admittedNation.indexOf(keyword) === -1))) {
            return null;
        }

        const admittedRegion = anchors[1].textContent?.trim() ?? null;

        return admittedRegion;
    }

    function fetchMovedToRegion(element: HTMLLIElement): string | null {
        // Inside this <li>, there are three <a> tags in the example:
        //    [0] => The nation link (e.g. "/nation=oathaastealre")
        //    [1] => The "moved from" region link (e.g. "/region=look_away")
        //    [2] => The "moved to" region link (e.g. "/region=kaisereich")
        const anchors = element.querySelectorAll<HTMLAnchorElement>('a');

        // Make sure we have at least 3 <a> tags
        if (anchors.length < 3) {
            return null; // Not enough anchors to match the pattern
        }

        // Ignore our own nation
        const movedFromNation = anchors[0].textContent?.trim() ?? null;
        const myNation = document.querySelector('#current-wa-nation')?.textContent?.trim() ?? null;
        if (movedFromNation === myNation) {
            return null; // Ignore our own nation
        }

        // The "moved to" region should be anchors[2]
        const movedToRegion = anchors[2].textContent?.trim() ?? null;

        return movedToRegion;
    }

    async function getRegionToChaseTo(): Promise<string | null> {
        const ulElement = document.querySelector<HTMLUListElement>('#reports');
        if (!ulElement) {
            return null;
        }

        const targetLi = Array.from(ulElement.querySelectorAll<HTMLLIElement>('li'))
            .find(li => li.textContent?.includes('moved from')
                     || li.textContent?.includes('admitted to the World Assembly'));

        if (!targetLi) {
            return null; // No matching LI found
        }

        if (targetLi.textContent?.includes('admitted to the World Assembly')) {
            return await fetchAdmittedRegion(targetLi);
        } else {
            return fetchMovedToRegion(targetLi);
        }
    }

    async function updateOccupationSequence(newSequence: string): Promise<void>
    {
        await setStorageValue('occupationsequence', newSequence);
        document.querySelector('#occupation-sequence').innerHTML = newSequence;
    }

    async function performOccupationSequence(): Promise<void>
    {
        const occupationSequence = await getStorageValue('occupationsequence') || 'ready';
        
        switch (occupationSequence) {
            case 'ready':
                // Start with chasing
                await performChaseAction();
                break;
            case 'awaiting-localid':
                // User pressed key again, update localid
                await performLocalIdUpdate();
                break;
            case 'awaiting-region':
                // User pressed key again, update region status
                await performRegionUpdate();
                break;
            case 'awaiting-endorsement':
                // User pressed key again, endorse delegate
                await performEndorsement();
                break;
        }
    }

    async function performChaseAction(): Promise<void>
    {
        const doNotMove: string[] = await getStorageValue('blockedregions') || [];
        const moveRegion = await getRegionToChaseTo();
        
        if (moveRegion) {
            if (doNotMove.indexOf(canonicalize(moveRegion)) !== -1) {
                status.innerHTML = `Blocked region: ${moveRegion}. Sequence stopped.`;
                await updateOccupationSequence('ready');
                return;
            }
            
            chrome.storage.local.get('localid', async (result) =>
            {
                const localId = result.localid;
                const formData = new FormData();
                formData.set('localid', localId);
                formData.set('region_name', moveRegion);
                formData.set('move_region', '1');
                let response = await makeAjaxQuery('/page=change_region', 'POST', formData);
                if (response.indexOf('This request failed a security check.') !== -1) {
                    status.innerHTML = `Failed to move to ${moveRegion}. Sequence stopped.`;
                    await updateOccupationSequence('ready');
                }
                else {
                    status.innerHTML = `Moved to ${moveRegion}. Press move key to update localid.`;
                    currentRegion.innerHTML = moveRegion;
                    document.querySelector('#wa-delegate').innerHTML = 'N/A';
                    document.querySelector('#last-wa-update').innerHTML = 'N/A';
                    await updateEndorsableNations();
                    // Wait for next keypress
                    await updateOccupationSequence('awaiting-localid');
                }
            });
        } else {
            status.innerHTML = 'No movement detected. Sequence stopped.';
            await updateOccupationSequence('ready');
        }
    }

    async function performLocalIdUpdate(): Promise<void>
    {
        let response = await makeAjaxQuery('/region=rwby', 'GET');
        getLocalId(response);
        status.innerHTML = 'Updated localid. Press move key to update region status.';
        // Wait for next keypress
        await updateOccupationSequence('awaiting-region');
    }

    async function performRegionUpdate(): Promise<void>
    {
        await updateRegionStatus({ target: null } as MouseEvent);
        status.innerHTML = 'Updated region status. Press move key to endorse delegate.';
        // Wait for next keypress
        await updateOccupationSequence('awaiting-endorsement');
    }

    async function performEndorsement(): Promise<void>
    {
        await endorseDelegate({ target: null } as MouseEvent);
        status.innerHTML = 'Occupation sequence completed.';
        // Reset sequence to ready
        await updateOccupationSequence('ready');
    }

    async function chasingButton(e: MouseEvent): Promise<void>
    {
        const occupationMode = await getStorageValue('occupationmode') || false;
        
        if (occupationMode) {
            // In occupation mode, use the sequence logic
            await performOccupationSequence();
            return;
        }
        
        // Original chasing logic for non-occupation mode
        const doNotMove: string[] = await new Promise((resolve, reject) =>
        {
            chrome.storage.local.get('blockedregions', (result) =>
            {
                if (typeof result.blockedregions !== 'undefined')
                    resolve(result.blockedregions);
                else
                    resolve([]);
            });
        });
        
        const moveRegion = await getRegionToChaseTo();
        if ((e.target as HTMLInputElement).value == 'Update Localid') {
            await manualLocalIdUpdate(e);
            (e.target as HTMLInputElement).value = 'Refresh';
        }
        else if (moveRegion) {
            chrome.storage.local.get('localid', async (result) =>
            {
                const localId = result.localid;
                const formData = new FormData();
                formData.set('localid', localId);
                formData.set('region_name', moveRegion);
                if (doNotMove.indexOf(canonicalize(moveRegion)) !== -1) {
                    return;
                }
                formData.set('move_region', '1');
                let response = await makeAjaxQuery('/page=change_region', 'POST', formData);
                if (response.indexOf('This request failed a security check.') !== -1)
                    status.innerHTML = `Failed to move to ${moveRegion}.`;
                else {
                    status.innerHTML = `Moved to ${moveRegion}`;
                    currentRegion.innerHTML = moveRegion;
                    await updateEndorsableNations();
                }
                (e.target as HTMLInputElement).value = 'Update Localid';
                (e.target as HTMLInputElement).setAttribute('data-moveregion', '');
                document.querySelector('#wa-delegate').innerHTML = 'N/A';
                document.querySelector('#last-wa-update').innerHTML = 'N/A';
            });
        }
    }
    /*async function chasingButton(e: MouseEvent): Promise<void>
    {
        // jump points and such
        const doNotMove: string[] = await new Promise((resolve, reject) =>
        {
            chrome.storage.local.get('blockedregions', (result) =>
            {
                if (typeof result.blockedregions !== 'undefined')
                    resolve(result.blockedregions);
                else
                    resolve([]);
            });
        });
        if ((e.target as HTMLInputElement).value == 'Refresh') {
            let response = await makeAjaxQuery('/template-overall=none/page=reports', 'GET');
            // only so we can use queryselector on the response DOM rather than using regex matching
            let responseDiv = document.createElement('div');
            responseDiv.innerHTML = response;
            let lis = responseDiv.querySelectorAll('li');
            reportsTime.innerHTML = (responseDiv.querySelector('input[name=report_hours]') as HTMLInputElement)
                .value;
            // add the reports items to the page so we don't have to make a second query for it
            reports.innerHTML = '';
            const maxReportsCount: number = await new Promise((resolve, reject) =>
            {
                chrome.storage.local.get('reportscount', (result) =>
                {
                    resolve(parseInt(result.reportscount));
                });
            }) || 10;
            let reportsAdded: number = 0;
            for (let i = 0; i !== lis.length; i++) {
                if (reportsAdded === maxReportsCount)
                    break;
                let liAnchors = lis[i].querySelectorAll('a');
                let images = lis[i].querySelectorAll('img');
                // fix link
                for (let j = 0; j != liAnchors.length; j++)
                    liAnchors[j].href = liAnchors[j].href.replace('page=blank/', '');
                // make images smaller
                for (let j = 0; j != images.length; j++) {
                    images[j].width = 12;
                    images[j].height = 12;
                }
                reports.innerHTML += `<li>${lis[i].innerHTML}</li>`;
                reportsAdded++;
            }
            let moveRegion = responseDiv.querySelector('.rlink:nth-of-type(3)');
            if (!moveRegion)
                return;
            let moveRegionValue = canonicalize(moveRegion.innerHTML);
            if (doNotMove.indexOf(moveRegionValue) !== -1)
                return;
            // don't allow us to move to the same region
            if (moveRegionValue === currentRegion.innerHTML)
                return;
            let moveRegionParent = moveRegion.parentElement;
            let movingNation: string = canonicalize(moveRegionParent.querySelector('.nnameblock').innerHTML);
            if (moveRegionParent.innerHTML.indexOf('relocated from') === -1)
                return;
            if (typeof moveCounts[moveRegionValue] === 'undefined')
                moveCounts[moveRegionValue] = [movingNation];
            else if (moveCounts[moveRegionValue].indexOf(movingNation) === -1)
                moveCounts[moveRegionValue].push(movingNation);
            (e.target as HTMLInputElement).value = `Move!`;
            (e.target as HTMLInputElement).setAttribute('data-moveregion', moveRegionValue);
        }
        else if ((e.target as HTMLInputElement).getAttribute('data-moveregion')) {
            chrome.storage.local.get('localid', async (result) =>
            {
                const localId = result.localid;
                const moveRegion = (e.target as HTMLInputElement).getAttribute('data-moveregion');
                let formData = new FormData();
                formData.set('localid', localId);
                formData.set('region_name', moveRegion);
                formData.set('move_region', '1');
                let response = await makeAjaxQuery('/page=change_region', 'POST', formData);
                if (response.indexOf('This request failed a security check.') !== -1)
                    status.innerHTML = `Failed to move to ${moveRegion}.`;
                else {
                    status.innerHTML = `Moved to ${moveRegion}`;
                    currentRegion.innerHTML = moveRegion;
                }
                (e.target as HTMLInputElement).value = 'Update Localid';
                (e.target as HTMLInputElement).setAttribute('data-moveregion', '');
                document.querySelector('#wa-delegate').innerHTML = 'N/A';
                document.querySelector('#last-wa-update').innerHTML = 'N/A';
            });
        }
        else if ((e.target as HTMLInputElement).value == 'Update Localid') {
            manualLocalIdUpdate(e);
            (e.target as HTMLInputElement).value = 'Refresh';
        }
    }*/

    async function updateRegionStatus(e: MouseEvent): Promise<void>
    {
        if (currentRegion.innerHTML == 'N/A')
            return;
        
        // Use the API to fetch region data
        const regionName = currentRegion.innerHTML;
        const response = await fetchWithRateLimit(`/cgi-bin/api.cgi?region=${regionName}&q=happenings+delegate+lastupdate`, {}, e?.target as HTMLInputElement);
        const responseText = await response.text();
        
        // Parse the XML response
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(responseText, "application/xml");
        
        // Get delegate information
        const delegateElement = xmlDoc.querySelector('DELEGATE');
        const lastUpdateElement = xmlDoc.querySelector('LASTUPDATE');
        
        if (delegateElement && delegateElement.textContent) {
            const delegateName = delegateElement.textContent;
            // Format delegate display similar to the original HTML version
            document.querySelector('#wa-delegate').innerHTML = `<span class="nname">${delegateName}</span>`;
            (document.querySelector('#delegate-nation') as HTMLInputElement).value = delegateName;
        } else {
            document.querySelector('#wa-delegate').innerHTML = 'None.';
            (document.querySelector('#delegate-nation') as HTMLInputElement).value = 'N/A';
        }
        
        // Update last WA update time
        if (lastUpdateElement && lastUpdateElement.textContent) {
            const lastUpdateTimestamp = Number(lastUpdateElement.textContent);
            const lastUpdateTime = timeAgo(lastUpdateTimestamp);
            document.querySelector('#last-wa-update').innerHTML = lastUpdateTime;
        } else {
            document.querySelector('#last-wa-update').innerHTML = 'N/A';
        }
        
        // Update region happenings
        chrome.storage.local.get('regionhappeningscount', (result) =>
        {
            let regionHappeningsCount: number = Number(result.regionhappeningscount) || 10;
            regionHappenings.innerHTML = '';
            
            // Parse happenings from the API response
            const happeningsData = parseApiHappenings(responseText);
            const happeningsText = happeningsData.text;
            const happeningsTimestamps = happeningsData.timestamps;
            
            // Display happenings up to the configured count
            for (let i = 0; i < Math.min(regionHappeningsCount, happeningsText.length); i++) {
                const formattedText = formatApiString(happeningsText[i]);
                const timeString = timeAgo(happeningsTimestamps[i]);
                regionHappenings.innerHTML += `<li>${timeString}: ${formattedText}</li>`;
            }
        });
    }

    async function checkCurrentRegion(e: MouseEvent): Promise<void>
    {
        let response = await makeAjaxQuery('/page=upload_flag', 'GET');
        let responseElement = document.createRange().createContextualFragment(response);
        let regionHref = (responseElement.querySelector('#panelregionbar > a') as HTMLAnchorElement).href;
        currentRegion.innerHTML = new RegExp('region=([A-Za-z0-9_]+)').exec(regionHref)[1];
        await updateEndorsableNations();
    }

    async function endorseDelegate(e: MouseEvent): Promise<void>
    {
        chrome.storage.local.get('localid', async (localidresult) =>
        {
            const nationName = (document.querySelector('#delegate-nation') as HTMLInputElement).value;
            if (nationName === 'N/A')
                return;
            const localId = localidresult.localid;
            let formData = new FormData();
            formData.set('nation', nationName);
            formData.set('localid', localId);
            formData.set('action', 'endorse');
            let endorseResponse = await makeAjaxQuery('/cgi-bin/endorse.cgi', 'POST', formData);
            if (endorseResponse.indexOf('Failed security check.') !== -1)
                status.innerHTML = `Failed to endorse ${nationName}.`;
            else
                status.innerHTML = `Endorsed ${nationName}.`;
        });
    }

    async function checkIfUpdated(e: MouseEvent): Promise<void>
    {
        const clickedButton = e.target as HTMLInputElement;
        didIUpdate.innerHTML = '';
        const response = await fetchWithRateLimit(`/cgi-bin/api.cgi?q=happenings;view=nation.${currentWANation.innerHTML};filter=change`, {}, clickedButton);
        const xml = await response.text();
        const happeningsObject = await parseApiHappenings(xml);
        const happeningsText = happeningsObject.text;
        const happeningsTimestamps = happeningsObject.timestamps;

        // limit to max 5 happenings to save space
        for (let i = 0; i != 3; i++) {
            if (typeof happeningsText[i] === 'undefined')
                break;
            else {
                didIUpdate.innerHTML += `<li>${timeAgo(happeningsTimestamps[i])}: ${formatApiString(happeningsText[i])}</li>`;
            }
        }
    }

    async function updateWorldHappenings(e: MouseEvent): Promise<void>
    {
        const clickedButton = e.target as HTMLInputElement;
        worldHappenings.innerHTML = '';
        const response = await fetchWithRateLimit('/cgi-bin/api.cgi?q=happenings;filter=move+member+endo', {}, clickedButton);
        const responseText = await response.text();
        const happeningsResponse = parseApiHappenings(responseText);
        const happeningsText = happeningsResponse.text;
        const happeningsTimestamps = happeningsResponse.timestamps;

        // max 10
        chrome.storage.local.get('worldhappeningscount', (result) =>
        {
            let maxHappeningsCount = Number(result.worldhappeningscount) || 10;
            for (let i = 0; i < maxHappeningsCount; i++) {
                worldHappenings.innerHTML += `<li>${timeAgo(happeningsTimestamps[i])}: ${formatApiString(happeningsText[i])}</li>`;
            }
        });
    }

    function copyWin(e: MouseEvent): void
    {
        // https://hackernoon.com/copying-text-to-clipboard-with-javascript-df4d4988697f
        let copyText = document.createElement('textarea');
        copyText.value = `W: https://www.nationstates.net/region=${currentRegion.innerHTML}`;
        document.body.appendChild(copyText);
        copyText.select();
        document.execCommand('copy');
        document.body.removeChild(copyText);
    }

    function copyOrders(e: MouseEvent): void
    {
        // https://hackernoon.com/copying-text-to-clipboard-with-javascript-df4d4988697f
        let copyText = document.createElement('textarea');
        const delegateNation: string = (document.querySelector('#delegate-nation') as HTMLInputElement).value;
        if (document.querySelector('#last-wa-update').innerHTML.indexOf('hour') === -1)
            return;
        else if (delegateNation.indexOf('N/A') !== -1)
            return;
        copyText.value =
            `@here **NOW**\nMove to: https://www.nationstates.net/region=${currentRegion.innerHTML}\nThen endorse: https://www.nationstates.net/nation=${canonicalize(delegateNation)}`;
        document.body.appendChild(copyText);
        copyText.select();
        document.execCommand('copy');
        document.body.removeChild(copyText);
    }

    function openRegion(e: MouseEvent): void
    {
        const regionUrl = document.querySelector('#current-region').innerHTML;
        window.open(`/region=${regionUrl}`);
    }

    async function toggleWorldAdmits(e: MouseEvent): Promise<void>
    {
        const trackWorldMembers: boolean = await getStorageValue('trackworldmembers') || false;
        chrome.storage.local.set({'trackworldmembers': !trackWorldMembers});
        notyf.success(trackWorldMembers ? `Stopped tracking world admits.` : 'Started tracking world admits.');
        (document.querySelector('#track-world-members') as HTMLInputElement).value = trackWorldMembers ? 'Track Admits' : 'Stop Tracking Admits';
    }

    // Update the list of switchers as soon as a new WA admit page is opened
    function onStorageChange(changes: object): void
    {
        for (let key in changes) {
            let storageChange = changes[key];
            if (key === 'switchers') {
                const newSwitchers: Switcher[] = storageChange.newValue;
                (document.querySelector('#num-switchers') as HTMLSpanElement).innerHTML = String(newSwitchers.length);
            }
            else if (key === 'currentwa')
                updateWANationDisplay(currentWANation, storageChange.newValue || 'N/A');
            else if (key === 'occupationmode') {
                const occupationStatus = document.querySelector('#occupation-status');
                occupationStatus.innerHTML = storageChange.newValue ? 'Enabled' : 'Disabled';
            }
            else if (key === 'occupationsequence') {
                const occupationSequence = document.querySelector('#occupation-sequence');
                occupationSequence.innerHTML = storageChange.newValue;
            }
            else if (key === 'trackednations') {
                const newTrackedNations: string[] = storageChange.newValue || [];
                const addedCount = newTrackedNations.length - (nationsTracked?.length || 0);
                
                // Update local tracking immediately for UI responsiveness
                nationsTracked = newTrackedNations;
                
                // Show immediate feedback that nations are being tracked
                if (addedCount > 0) {
                    // Don't override important status messages
                    const currentStatus = status.innerHTML;
                    if (!currentStatus.includes('Failed') && !currentStatus.includes('Error')) {
                        if (addedCount === 1) {
                            // Keep the specific nation tracking message from the button click
                        } else {
                            status.innerHTML = `Tracking ${addedCount} new nations.`;
                        }
                    }
                }
            }
        }
    }

    /*
     * Event Listeners
     */

    document.querySelector('#resign').addEventListener('click', resignWA);
    document.querySelector('#admit').addEventListener('click', admitWA);
    document.querySelector('#refresh-endorse').addEventListener('click', refreshEndorse);
    document.querySelector('#refresh-dossier').addEventListener('click', refreshDossier);
    document.querySelector('#set-raider-jp').addEventListener('click', setRaiderJP);
    document.querySelector('#move-to-jp').addEventListener('click', moveToJP);
    document.querySelector('#chasing-button').addEventListener('click', chasingButton);
    document.querySelector('#update-localid').addEventListener('click', manualLocalIdUpdate);
    document.querySelector('#update-wa-status').addEventListener('click', manualChkUpdate);
    document.querySelector('#update-region-status').addEventListener('click', updateRegionStatus);
    document.querySelector('#check-current-region').addEventListener('click', checkCurrentRegion);
    document.querySelector('#check-if-updated').addEventListener('click', checkIfUpdated);
    document.querySelector('#copy-win').addEventListener('click', copyWin);
    document.querySelector('#endorse-delegate').addEventListener('click', endorseDelegate);
    document.querySelector('#update-world-happenings').addEventListener('click', updateWorldHappenings);
    document.querySelector('#open-region').addEventListener('click', openRegion);
    document.querySelector('#copy-orders').addEventListener('click', copyOrders);
    document.querySelector('#set-sse-timeout').addEventListener('click', async () =>
    {
        const timeoutValue: number = Number((document.querySelector('#sse-timeout-value') as HTMLInputElement).value);
        if (timeoutValue) {
            await setStorageValue('ssetimeout', timeoutValue);
            notyf.success(`Set SSE timeout to ${timeoutValue} seconds`);
        }
    });
    document.querySelector('#track-world-members').addEventListener('click', toggleWorldAdmits);
    document.addEventListener('keyup', keyPress);
    chrome.storage.onChanged.addListener(onStorageChange);

    /*
     * Initialization
     */

    chrome.storage.local.get(['switchers', 'currentwa', 'occupationmode', 'occupationsequence', 'trackworldmembers'], (result) =>
    {
        try {
            document.querySelector('#num-switchers').innerHTML = result.switchers.length as string;
        } catch(e) {
            // no wa links in storage, do nothing
            if (e instanceof TypeError) {}
        }

        updateWANationDisplay(currentWANation, result.currentwa || 'N/A');
        
        const occupationStatus = document.querySelector('#occupation-status');
        const occupationSequence = document.querySelector('#occupation-sequence');
        const trackWorldMembers = document.querySelector<HTMLInputElement>('#track-world-members');
        occupationStatus.innerHTML = result.occupationmode ? 'Enabled' : 'Disabled';
        occupationSequence.innerHTML = result.occupationsequence || 'Ready';
        trackWorldMembers.value = result.trackworldmembers ? 'Stop Tracking Admits' : 'Track Admits';

        if (!(result.occupationmode)) {
            document.querySelectorAll('.occupation-mode-toggle').forEach((element) =>
            {
                element.classList.add('hidden');
            });
        }
    });
})();
