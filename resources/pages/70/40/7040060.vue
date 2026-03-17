<template>
<v-container fluid v-resize="onResize">
    <v-row align="center" justify="center">
        <v-col cols="2">
            <BaseDatePicker v-model="selectedDate" default :label="$t('date')" />
        </v-col>
        <v-col cols="10">
            <div class="d-flex align-center justify-end">
                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
                <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="printReport" />
            </div>
        </v-col>
        <!-- vng-154 dvg add  @onRowPrepared= -->
        <v-col cols="12">
            <DataGridView select_mode="Single" ref="dataGrid" :max_height="150" sel_procedure="LG_SEL_DSBS20260_2_NJ" 
            :filter_paras="[selectedDate]" :header="headers" @onRowPrepared="onRowPrepared" />
        </v-col>
        <v-col cols="12">
            <DataGridView select_mode="Single" ref="dataGrid2" :max_height="200" sel_procedure="LG_SEL_DSBS20260_3_NJ" 
            :filter_paras="[selectedDate]" :header="headers2" @onRowPrepared="onRowPrepared2" />
        </v-col>
        <v-col cols="12">
            <DataGridView select_mode="Single" ref="dataGrid3" :max_height="limitHeight" sel_procedure="LG_SEL_DSBS20260_1_NJ" 
            :filter_paras="[selectedDate]" :header="headers3" @onRowPrepared="onRowPrepared3" />
        </v-col>
    </v-row>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    data() {
        return {
            // set it in here
            selectedDate: "",
        };
    },

    created() {},

    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return Math.floor(this.formContainerHeight / 2);
        },
        headers() {
            return [{
                    dataField: "INFO",
                    caption: this.$t("info"),
                    allowEditing: false,
                    width:  "120" ,
                },
                {
                    dataField: "ITEM_TYPE_10",
                    caption: this.$t("item_type_10"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "ITEM_TYPE_20",
                    caption: this.$t("item_type_20"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "ITEM_TYPE_30",
                    caption: this.$t("item_type_30"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "ITEM_TYPE_40",
                    caption: this.$t("item_type_40"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "AR_AMT",
                    caption: this.$t("ar_amt"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
            ];
        },
        headers2() {
            return [{
                    dataField: "FULL_NAME",
                    caption: this.$t("full_name"),
                    allowEditing: false,
                    width:  "120" ,
                },
                {
                    dataField: "ITEM_TYPE_10",
                    caption: this.$t("item_type_10"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "ITEM_TYPE_20",
                    caption: this.$t("item_type_20"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "ITEM_TYPE_30",
                    caption: this.$t("item_type_30"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "ITEM_TYPE_40",
                    caption: this.$t("item_type_40"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "AR_AMT",
                    caption: this.$t("ar_amt"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
            ];
        },
        headers3() {
            return [{
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    allowEditing: false,
                    width:  "120" ,
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    allowEditing: false,
                },
                {
                    dataField: "ITEM_TYPE_10",
                    caption: this.$t("item_type_10"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },                
                {
                    dataField: "ITEM_TYPE_20",
                    caption: this.$t("item_type_20"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "ITEM_TYPE_30",
                    caption: this.$t("item_type_30"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "ITEM_TYPE_40",
                    caption: this.$t("item_type_40"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
                {
                    dataField: "AR_AMT",
                    caption: this.$t("ar_amt"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0  
                },
            ];
        },
    },

    methods: {
 
        onRowPrepared3(e) {
            if (e.rowType === "data") {
                if (e.data.PARTNER_ID == null) {
                    e.rowElement.style.fontWeight = "bold";
                    e.rowElement.style.background = "#FFE194";
                }
            }
        },
        async search() {
            this.$refs.dataGrid.loadData();
            this.$refs.dataGrid2.loadData();
            this.$refs.dataGrid3.loadData();
        },

        async printReport() {
            console.log("printReport");
            let today = new Date();
            var param = [{
                P_DATE: this.selectedDate,
                P_DATE_TODAY: this._formatDate(today, "-"),
            }, ];
            // File name use for save as file
            var file_nm = "rpt_7040060" + "_" + this.user.USER_ID + ".xlsx";
            //file js use for make excel: gsf20\app\Controllers\Http\report\70\50\rpt7050001.js
            var url_path = "/report/rpt7040060/rpt7040060_01";
            try {
                const result = await this.$axios.$get(url_path, {responseType: "blob",params: {para: param},});
                this._ExcelSaveAs(result, file_nm);
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
    },
};
</script>
