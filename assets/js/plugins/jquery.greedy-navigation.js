/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

var breaks = [];

function updateNav() {
  // Recalculate from the full navigation on every resize.
  while ($hlinks.children().length) {
    $hlinks.children().first().appendTo($vlinks);
  }

  if ($vlinks.width() <= $nav.width()) {
    $btn.addClass('hidden');
    $hlinks.addClass('hidden');
    $btn.removeClass('close');
    $btn.attr('count', 0);
    return;
  }

  $btn.removeClass('hidden');
  var availableSpace = $nav.width() - $btn.width() - 30;

  // Keep the site title visible on smaller screens.
  while ($vlinks.width() > availableSpace && $vlinks.children().length > 1) {
    $vlinks.children().last().prependTo($hlinks);
  }

  $btn.attr('count', $hlinks.children().length);
}

// Window listeners

$(window).resize(function() {
  updateNav();
});

$btn.on('click', function() {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();