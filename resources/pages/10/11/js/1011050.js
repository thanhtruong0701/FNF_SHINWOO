import moment from "moment"
let _1011050 = {
    cellChangedCustom: (that, args, rowData) => {
        //vng-207 auto set child end date = birth + 6 years
        if(args.datafield == "CHILD_START_DT") {
            let birth_dt = rowData["BIRTH_DT"];
            let start_dt = rowData["CHILD_START_DT"];
            if(!!birth_dt) {
                if(start_dt =="" || start_dt== null) {
                    that.$refs.idGrid.onSet("CHILD_END_DT", null, true, args.rowindex)
                    return ;
                }
                if(start_dt < birth_dt) {
                    that.showNotification(  "warning", that.$t("cannot_set_child_start_date_less_than_birth_date"),  "" );
                    that.$refs.idGrid.onSet("CHILD_START_DT", null, true, args.rowindex)
                    that.$refs.idGrid.onSet("CHILD_END_DT", null, true, args.rowindex)
                    return ;
                }
                let bDate = moment(birth_dt, "YYYYMMDD");
                let childEndDate = bDate.add(6, 'years').format("YYYYMMDD");
                that.$refs.idGrid.onSet("CHILD_END_DT", childEndDate, true, args.rowindex)
            } else {
                that.showNotification(  "warning", that.$t("please_add_birth_date"),  "" );
                that.$refs.idGrid.onSet("CHILD_START_DT", null, true, args.rowindex)
                that.$refs.idGrid.onSet("CHILD_END_DT", null, true, args.rowindex)
            }
        }

        if(args.datafield == "BIRTH_DT") {
            let birth_dt = rowData["BIRTH_DT"];
            let start_dt = rowData["CHILD_START_DT"];
            if(start_dt != "" &&  start_dt != null) {
                let bDate = moment(birth_dt, "YYYYMMDD");
                let childEndDate = bDate.add(6, 'years').format("YYYYMMDD");
                that.$refs.idGrid.onSet("CHILD_END_DT", childEndDate, true, args.rowindex)
            }
        }
        
    }
}

export default _1011050;