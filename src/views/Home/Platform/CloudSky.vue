<template>
  <div class="cloud-sky" aria-hidden="true">
    <svg viewBox="0 0 1600 900" preserveAspectRatio="none" fill="none">
      <defs>
        <pattern id="sky-dust" width="237" height="157" patternUnits="userSpaceOnUse">
          <g fill="#a8dcff">
            <circle cx="23" cy="68" r="1.2" opacity=".45" />
            <circle cx="86" cy="135" r=".8" opacity=".48" />
            <circle cx="176" cy="91" r="1.6" opacity=".28" />
            <circle cx="195" cy="11" r="1" opacity=".6" />
            <circle cx="118" cy="33" r="1.4" opacity=".2" />
          </g>
        </pattern>
        <linearGradient id="wave-ink">
          <stop stop-color="currentColor" stop-opacity=".76" />
          <stop offset=".32" stop-color="currentColor" stop-opacity=".11" />
          <stop offset=".57" stop-color="#7ddaff" stop-opacity=".14" />
          <stop offset="1" stop-color="currentColor" stop-opacity=".85" />
        </linearGradient>
        <path id="sky-line" pathLength="100" d="M-60 380 Q800 1260 1660 380" />
      </defs>
      <rect width="1600" height="900" fill="url(#sky-dust)" />
      <g stroke="url(#wave-ink)">
        <ellipse cx="800" cy="1550" rx="1160" ry="882" opacity=".45" />
        <ellipse cx="800" cy="1550" rx="1170" ry="894" stroke-dasharray="2 9" />
        <path d="M-60 200 Q800 1070 1660 200" opacity=".4" />
        <use href="#sky-line" stroke-width="1.5" />
        <use href="#sky-line" class="light-run" stroke="#c7f6ff" stroke-width="3" stroke-linecap="round" />
      </g>
      <g class="near-wave" stroke="url(#wave-ink)" stroke-width=".95">
        <path d="M-80 410 C270 920 530 635 821 768 S1320 915 1690 350" />
        <path d="M-80 427 C270 908 530 649 821 774 S1320 898 1690 373" />
        <path d="M-80 444 C270 896 530 663 821 780 S1320 881 1690 396" />
        <path d="M-80 461 C270 884 530 677 821 786 S1320 864 1690 419" />
        <path d="M-80 478 C270 872 530 691 821 792 S1320 847 1690 442" />
        <path d="M-80 495 C270 860 530 705 821 798 S1320 830 1690 465" />
        <path d="M-80 512 C270 848 530 719 821 804 S1320 813 1690 488" />
        <path d="M-80 529 C270 836 530 733 821 810 S1320 796 1690 511" />
        <path d="M-80 546 C270 824 530 747 821 816 S1320 779 1690 534" />
        <path d="M-80 563 C270 812 530 761 821 822 S1320 762 1690 557" />
        <path d="M-80 580 C270 800 530 775 821 828 S1320 745 1690 580" />
        <path d="M-80 597 C270 788 530 789 821 834 S1320 728 1690 603" />
        <path d="M-80 614 C270 776 530 803 821 840 S1320 711 1690 626" />
        <path d="M-80 631 C270 764 530 817 821 846 S1320 694 1690 649" />
        <path d="M-80 648 C270 752 530 831 821 852 S1320 677 1690 672" />
        <path d="M-80 665 C270 740 530 845 821 858 S1320 660 1690 695" />
        <path d="M-80 682 C270 728 530 859 821 864 S1320 643 1690 718" />
        <path d="M-80 699 C270 716 530 873 821 870 S1320 626 1690 741" />
        <path d="M-80 716 C270 704 530 887 821 876 S1320 609 1690 764" />
      </g>
    </svg>
  </div>
</template>
