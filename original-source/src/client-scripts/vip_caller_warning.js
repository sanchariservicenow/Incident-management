/*
 * Client Script | Table: incident | Type: onChange | Field: caller_id
 */
function onChange(control, oldValue, newValue, isLoading) {
    if (!newValue) {
        return;
    }
    g_form.hideFieldMsg('caller_id', true);
    var ga = new GlideAjax('IncidentUtilsAjax');
    ga.addParam('sysparm_name', 'isVipCaller');
    ga.addParam('sysparm_user_id', newValue);
    ga.getXMLAnswer(function(answer) {
        if (answer === 'true') {
            g_form.showFieldMsg('caller_id', 'VIP caller: handle with priority.', 'info');
        }
    });
}
