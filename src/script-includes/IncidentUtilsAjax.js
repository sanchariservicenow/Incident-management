/*
 * Script Include | Name: IncidentUtilsAjax | Client callable: true | Accessible from: This application scope only
 */
var IncidentUtilsAjax = Class.create();
IncidentUtilsAjax.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
    isVipCaller: function() {
        var user = new GlideRecordSecure('sys_user');
        if (user.get(this.getParameter('sysparm_user_id'))) {
            return user.getValue('vip') == '1' ? 'true' : 'false';
        }
        return 'false';
    },
    type: 'IncidentUtilsAjax'
});
