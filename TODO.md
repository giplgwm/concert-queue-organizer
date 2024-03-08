BUGS:bug::bug::bug::bug::bug::bug::bug::bug::bug::bug::bug::bug::bug::bug::bug::bug::bug:
=====

- [X] AKST Time zone. Jobs can not be imported that have this time zone. It breaks the sorting, Time zone selection, and usually the time itself
  - [x] IMPORTING function takes the last 3 letters of the time as a substring to convert into a 3 letter TIMEZONE identifier. The middle of this is then checked for a D and converted to S -> double check for any more bugs there.~~
  - [x] BETTER IMPORT:
  - [x] Read the string in reverse up until the first (last) space ' ' character. Once we hit the first space, evaluate if what we read was either a time zone identifier, or AM/PM. This takes the guessing out of what will happen when any arbitrary job is imported whether it has a timezone or not. Why the hell didnt i do it this way the first time? сука
- [x] No time Zone. Jobs with no time zone being imported tend to add an extra AM or PM for some reason. Probably due to the way the string is being sliced up
- [x] 12:NaN Bug. Not exactly sure whats causing this one. Might be an extension of the No time zone issue above. Some imported jobs will come through with the time as 12:NaN (Not a number).
- [ ] White flash when reloading in dark mode. Page is being loaded with white background first and then dark mode is activating after the DOM loads and the event fires, when we really should be adding it from the beginning before the DOM is fully loaded/visible if possible. Media query for the dark mode preference might be a way to do it?
- [x] Inconsistency when importing/adding a job to a category that already has the same job number. This shouldn't be done anyway, so we can fix this easily by checking the queue for the job number first before creating it. This causes inconsistencies because the Page elements that correlate to the jobs are set to an ID by job number, duplicate ID = glitchy behaviour. Fixed with aforementioned strategy
- [x] Animation glitch when dropping an element into a box and quickly dropping it into a different one. The element jumps into position because the animation class is being removed from the setTimeout happening on the first drop. should be fixable if we remove an existing Timeout before setting the new one! <-- this solution seems to work fine.
- [ ] Another animation glitch on consecutive sorts. This is because of the setTimeout again, but this one doesn't seem as simple as fixing the original animation glitch. This one is less jarring, but still bugs me. Should be fixable by removing the timeout on sort? And then re-adding it at the very end of the sorting function perhaps? Remove timeout from all objects on sort -> Re-add it at the end of the sorting algo
- [ ] 


To do
======
- [x] Scheduled To- list.
  - [x] Where to put it? Side window? popup? 5 sections seems cluttered on the screen, and scheduled jobs can be ignored on a 'dashboard' view.
    - [x] Settings toggle to show/hide it?
    - Will this break anything else relying on there being 4 options for 'category' variable?
- [ ] Refactor css. Styling by ID is proving to be very inefficient and causing a lot of duplication. Tons of it in fact. Utilize classes better.
- [x] NEED TO MAKE MONDAYS JOBS APPEAR IN THE TOMORROW COLUMN ON FRIDAY!
  - [ ] NEXT x DAYS ?
- [x] Bug Report Button / Feature Request Button. Will this need a backend running or can we utilize some form API or google forms etc? GOOGLE FORM SEEMS TO WORK in iframe
- [ ] Re-add and fix the expedite detection on import. Also need to add an expedite identifier to jobs in general.
  - When a job is imported. The final column will tell us if there is any extra identifier. Can we tell which one? Ctrl c + Ctrl v into notepad shows some extra whitespace characters -> Which we can use to tell if there IS an extra property (fac, quote approved, expedite, etc) but we cant tell WHICH one from just the presence of that space. Too many possibilities to just call them all expedites. How can we tell?