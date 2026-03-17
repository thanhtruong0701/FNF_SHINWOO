<template>
<v-container fluid v-resize="onResize">
    <v-row align="center" justify="center">
        <v-col cols="3" v-show="false">
            <GwRadioGroup slot="8" row :items="typedateList" v-model="type_date" />
        </v-col>
        <v-col cols="3">
            <BaseDatePicker v-model="selectedMonth" month outlined default :label="$t('month')"></BaseDatePicker>
        </v-col>
        <v-col cols="6">
            <div class="d-flex align-center justify-end">
                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
                <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="printReport" />
            </div>
        </v-col>
        <!-- vng-154 dvg add  @onRowPrepared= -->
        <v-col cols="8">
            <DataGridView select_mode="Single" ref="dataGrid" :max_height="300" sel_procedure="LG_SEL_6009540_1_NJ" :filter_paras="[selectedMonth,type_date]" :header="headers" @onRowPrepared="onRowPrepared" />
        </v-col>
        <v-col cols="4">
            <DataGridView select_mode="Single" ref="dataGrid2" :max_height="300" sel_procedure="LG_SEL_6009540_2_NJ" :filter_paras="[selectedMonth,type_date]" :header="headers2" @onRowPrepared="onRowPrepared2" />
        </v-col>
        <v-col cols="12">
            <DataGridView select_mode="Single" ref="dataGrid3" :max_height="limitHeight" sel_procedure="LG_SEL_6009540_3_NJ" :filter_paras="[selectedMonth,type_date]" :header="headers3" @onRowPrepared="onRowPrepared3" />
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
            selectedMonth: "",
            type_date: "AP_TRANS",
        };
    },

    created() {},

    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        typedateList() {
            return [{
                    value: "AP_STOCK",
                    text: this.$t('settlement')
                },
                {
                    value: "IN_STOCK",
                    text: this.$t('occurrence')
                },
                {
                    value: "AP_TRANS",
                    text: this.$t('trans_date')
                }
            ]
        },
        limitHeight() {
            return Math.floor(this.formContainerHeight / 2);
        },
        headers() {
            return [{
                    dataField: "MONTH_",
                    caption: this.$t("month_"),
                    allowEditing: false,
                },
                {
                    dataField: "AP_TRAMT_10",
                    caption: this.$t("ap_tramt_10"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "AP_TRAMT_20",
                    caption: this.$t("ap_tramt_20"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "AP_TRAMT_30",
                    caption: this.$t("ap_tramt_30"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "AP_TRAMT_40",
                    caption: this.$t("ap_tramt_40"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "AP_TRAMT_TTL",
                    caption: this.$t("ap_tramt_ttl"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
            ];
        },
        headers2() {
            return [{
                    dataField: "MM",
                    caption: this.$t("mm"),
                    allowEditing: false,
                },
                {
                    dataField: "AP_AMT",
                    caption: this.$t("ap_amt"),
                    allowEditing: false,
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
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    allowEditing: false,
                },
                {
                    dataField: "AP_TRAMT_10",
                    caption: this.$t("ap_tramt_10"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "AP_TRAMT_20",
                    caption: this.$t("ap_tramt_20"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "AP_TRAMT_30",
                    caption: this.$t("ap_tramt_30"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "AP_TRAMT_40",
                    caption: this.$t("ap_tramt_40"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "AP_TRAMT_TTL",
                    caption: this.$t("ap_tramt_ttl"),
                    allowEditing: false,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 0
                },
            ];
        },
    },

    methods: {
        /* the function fill background color */
        onRowPrepared(e) {
            if (e.rowType === "data") {
                if (e.data.MONTH_ == null) {
                    e.rowElement.style.fontWeight = "bold";
                    e.rowElement.style.background = "#ED8E7C";
                }
            }
        },
        onRowPrepared2(e) {
            if (e.rowType === "data") {
                if (e.data.MM == null) {
                    e.rowElement.style.fontWeight = "bold";
                    e.rowElement.style.background = "#ED8E7C";
                }
            }
        },
        onRowPrepared3(e) {
            if (e.rowType === "data") {
                if (e.data.PARTNER_ID == null) {
                    e.rowElement.style.fontWeight = "bold";
                    e.rowElement.style.background = "#ED8E7C";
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
                P_MONTH: this.selectedMonth,
                P_MONTH_D: this._formatDate(this.selectedMonth, "-"),
                P_DATE_TODAY: this._formatDate(today, "-"),
            }, ];
            // File name use for save as file
            var file_nm = "rpt_7050002" + "_" + this.user.USER_ID + ".xlsx";
            //file js use for make excel: gsf20\app\Controllers\Http\report\70\50\rpt7050001.js
            var url_path = "/report/rpt7050002/rpt7050002_01";
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    },
                });
                this._ExcelSaveAs(result, file_nm);
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
    },
};
</script>
