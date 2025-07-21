function import_jobs(string_entered) {
  let pmMode = false;
  
  if (string_entered === '') {
    return;
  }
  let string_fixed = '';

  if (string_entered.includes('Pf	City	State	Status	EQ	')) {
    string_fixed = string_entered.split("Pf	City	State	Status	EQ	")[1];
  } else {
    string_fixed = string_entered;
  }

  if (string_fixed.includes("Cust# Last Update	Sched.Date&Time")) {
    console.log("PM QUEUE DETECTED")
    pmMode = true;
  } else {
    console.log("PF queue detected!")
  }

  if (pmMode) {
    string_fixed = string_fixed.trim().split("WT#	")[1]
  }
  const jobEntries = string_fixed.trim().split(/^|\n(?=\d+\t)/m);
  const timezonefinish = {
    'AT': 'AST',
    'AKT': 'AKST',
    'ET': 'EST',
    'MT': 'MST',
    'PT': 'PST',
    'CT': 'CST',
    'HT': 'HAST',
    'HST': 'HAST',
    'HAS': 'HAST',
    'KST': 'AKST',
    'AKS': 'AKST',
  }
  let nowDate = new Date();
  let tomorrow = new Date();
  tomorrow.setDate(nowDate.getDate() + 1);
  while (tomorrow.getDay() === 0 || tomorrow.getDay() === 6) {
    tomorrow.setDate(tomorrow.getDate() + 1);
  }

  jobEntries.forEach(jobEntry => {
    let status = ""
    const info = jobEntry.split('\t');
    let date_str = ''
    let due = ''
    let city = ''
    let state = ''
    let pf = ''
    if (pmMode) {
      date_str = info[5]
      due = info[6]
      status = info[4]
      city = info[10]
      state = info[11]
      pf = info[8]
    } else { //Pf importing
      date_str = info[4];
      due = info[5];
      status = info[6];
      city = info[9];
      state = info[10];
    }
    const num = info[0];
    let sow = '';
    /** 
    if (status.includes('Install')) {
      sow = 'Install';
    } else if (status.includes('Site Survey')) {
      sow = 'Survey';
    } else if (status.includes('Extend/Test/I')) {
      sow = 'Extend/Test/Install';
    } else if (status.includes('Issue')) {
      sow = 'Issues';
    } else if (status.includes('On Hold')) {
      sow = 'On Hold';
    } else if (status.includes('Extend and')) {
      sow = 'Extend and Test';
    } else if (status.includes('Uninstall')) {
      sow = 'Uninstall';
    } else if (status.includes('Revisit')) {
      sow = 'Revisit';
    } else if (status.includes('Status')) {
      sow = status;
      }
      */
    sow = status || ""

    let category = '';
    let time = '';
    let timeZone = '';
    let date_note = '';

    try {
      if (date_str.length < 5 || status.includes('Issue') || status.includes("Status") || status.trim() == "" || status.includes("Order - To")) {
        date = ''
        category = 'Unscheduled'
        date_note = 'Due: ' + due
      }
      else {
        let timezone_str = date_str.split(' ').pop().replace('D', 'S');
        if (timezone_str === 'AM' || timezone_str === 'PM') {
          timezone_str = '';
        }
        if (timezone_str in timezonefinish) {
          timezone_str = timezonefinish[timezone_str];
        }
        timeZone = timezone_str;

        date = new Date(Date.parse(date_str.substring(0, date_str.length - timeZone.length)));



        // Check if the year, month, and day of the month are the same
        let isSameDay = date.getFullYear() === nowDate.getFullYear() &&
          date.getMonth() === nowDate.getMonth() &&
          date.getDate() === nowDate.getDate();


        let isTomorrow = date.getFullYear() === tomorrow.getFullYear() &&
          date.getMonth() === tomorrow.getMonth() &&
          date.getDate() === tomorrow.getDate();

        if (isSameDay) {
          category = 'Today'
        } else if (isTomorrow) {
          category = 'Tomorrow'
        } else if (date > tomorrow) {
          category = 'Scheduled'
        }
        if (status.includes('Completed')) {
          category = 'Completed'
        }
        let hours = date.getHours();
        let minutes = date.getMinutes();

        // Formatting hours and minutes to ensure two digits
        hours = hours.toString().padStart(2, '0');
        minutes = minutes.toString().padStart(2, '0');

        /**  timeZone = date_str.substring(date_str.length - 3)
        if (timeZone.charAt(1) === 'D') {
          timeZone = timeZone.charAt(0) + 'S' + timeZone.charAt(2);
        } */ //This shit is stupid. Dumbass. More adaptable version up above.


        // Combine hours and minutes for 24-hour format
        let timeIn24HourFormat = hours + ':' + minutes;
        time = timeIn24HourFormat || time;

        if (category === 'Scheduled') {
          date_note = (date.getMonth() + 1).toString().padStart(2, '0') + '/' + date.getDate() + '/' + date.getFullYear()
        }



      }
    } catch (TypeError) {
      return;
    } finally {
      /*console.log(
        "num: ", num,
        "category: ", category,
        "Status: ", sow,
        info
      )**/
      if (category !== '') {
        if (document.getElementById(num) !== null) {
          if (document.getElementById(num).parentElement.parentElement.id !== category) {
            document.getElementById(num).remove();
          }
          else return;
        }
        if (pf) {
          date_note += "\n" + pf.replace("P1", "")
        }
        job = new Job(num, category, false, sow, time, timeZone, date_note, city, state);
      }
    }

  });
  sortCategoryBySched();
  sortCategoryByDate();
  sortCategoryByDue();
}