var Search = {};
(function ($) {
    "use strict";

    $(function () {
        function toggleListItems(showMoreEl, listItemEl, visibleCount = 5) {
            const showMore = $(showMoreEl);
            const listItems = $(`${listItemEl} > li`);
            const showTxt = showMore.data("show");
            const hideTxt = showMore.data("hide");

            showMore.text(showTxt);
            listItems.slice(visibleCount, -1).addClass("unactive");

            showMore.on("click", function (event) {
                event.preventDefault();
                const isExpanded = listItems.eq(visibleCount).hasClass("unactive");
                listItems.slice(visibleCount, -1).toggleClass("unactive", !isExpanded);
                showMore.text(isExpanded ? hideTxt : showTxt);
            });
        }

        function toggleDropdown(triggerSelector, dropdownSelector) {
            $(triggerSelector).on("click", function (event) {
                event.preventDefault();
                event.stopPropagation();

                const itemCheck = $(this).siblings(dropdownSelector);
                $(triggerSelector).not(this).siblings(dropdownSelector).slideUp().removeClass("active");
                itemCheck.slideToggle().toggleClass("active");
            });

            $(dropdownSelector).on("click", function (event) {
                event.stopPropagation();
            });

            $(document).on("click", function () {
                $(dropdownSelector).slideUp().removeClass("active");
            });
        }

        toggleListItems(".js-show-more-category", ".js-list-category");
        toggleListItems(".js-show-more-tag", ".js-list-work-tag");
        toggleDropdown(".js-itemCap", ".js-itemCheck");
    });
})(jQuery);