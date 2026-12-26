    document.addEventListener('DOMContentLoaded', function() {
        // Disable Right Click
        document.addEventListener('contextmenu', event => event.preventDefault());

        // Disable Copy, Cut, Paste
        document.addEventListener('copy', event => {
            event.preventDefault();
            // Optional: alert('Copying is disabled during the exam.');
        });
        document.addEventListener('cut', event => event.preventDefault());
        document.addEventListener('paste', event => event.preventDefault());

        // Disable Selection (Extra Safety)
        document.onselectstart = function() { return false; };
        
        // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U (Optional DevTools Blocking)
        document.onkeydown = function(e) {
            if (e.keyCode == 123) { // F12
                return false;
            }
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { // Ctrl+Shift+I
                return false;
            }
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { // Ctrl+Shift+J
                return false;
            }
            if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { // Ctrl+U
                return false;
            }
        }
    });
