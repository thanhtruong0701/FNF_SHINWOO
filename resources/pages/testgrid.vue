<template>
<div>
    <JqxButton @click="loadData()" :height="20">Load Data</JqxButton>
    <JqxButton @click="addRow()" :height="20">AddRow</JqxButton>
    <JqxButton @click="freshData()" :height="20">freshData</JqxButton>
    <v-card outlined tile :height="limitHeight" :max-height="limitHeight" style="overflow-y: scroll;" v-resize="onResize">
        <iframe :src="pdfUrl" height="100%" width="100%" v-if="!formHasNoManual"></iframe>
        <v-alert prominent text border="left" color="info" icon="mdi-file-alert" v-else>{{ $t('form_has_no_manual') }}</v-alert>
    </v-card>
    <BaseGridView ref="gridview" :showaggregates="true" :showstatusbar="true" @rowCount="onTotalRows" :header="header" sel_procedure="LG_SEL_8050030_NOCACHE" upd_procedure="LG_UPD_8050030" :update_paras="['TCO_COMPANY_PK','STRG_ID','STRG_NAME','USE_YN','STORAGE_TYPE']" :filter_paras="[this.mCompany]"></BaseGridView>
    <p>Total rows:{{totalRows}}</p>

</div>
</template>

<script>
import JqxButton from "jqwidgets-scripts/jqwidgets-vue/vue_jqxbuttons.vue";
export default {
    components: {
        JqxButton,
    },
    data: function () {
        return {
            pdfUrl: "",
            totalRows: 0,
            mCompany: 22134,
            header: [{
                    dataField: 'TCO_COMPANY_PK',
                    caption: this.$t('company'),
                    allowEditing: true,
                    summaryType: 'sum',
                    formatFloat: '3'
                },
                {
                    caption: this.$t('storage'),
                    columns: [{
                            dataField: 'STRG_ID',
                            caption: this.$t('storage_id'),
                            allowEditing: true,
                        },
                        {
                            dataField: 'STRG_NAME',
                            caption: this.$t('storage_nm'),
                            allowEditing: true,
                        },
                    ]
                },

                {
                    dataField: 'USE_YN',
                    caption: this.$t('active'),
                    allowEditing: true,
                    dataType: 'checkbox',
                },
                {
                    dataField: 'STORAGE_TYPE',
                    caption: this.$t('storage_type'),
                    allowEditing: true,
                },
                {
                    dataField: 'ADDR_NM',
                    caption: this.$t('full_addr'),
                    allowEditing: true,
                },
            ],
            getWidth: 1000,

        }
    },
    created() {
        this.getFile()
    },
    methods: {
        async getFile() {
            const url = "http://10.100.10.20:4006/api/dso/getfile?file_name=/pdf/2021/10/rpt-1635189316371-rpt_CS80070_01_vng-251.pdf&token=U2FsdGVkX184TGO0t4X3tXs1L2a3S4hms1L2a3S4h8YNsib3VtIO7nMGHkrGiRSCH9Qj9Ls1L2a3S4hRlzG1snVped9XiX23s1L2a3S4hRykRp1L2u3Sck3YmakOuAG8QpaqGp8CD6coUT7s1L2a3S4hnVh4KkpDqkUwzAk0iMU9Qr";
            const res = await this.$axios.$get(url, {
                responseType: "blob"
            });
            const blob = new Blob([res], {
                type: "application/pdf"
            });
            const pdfUrl = window.URL.createObjectURL(blob);
            this.pdfUrl = pdfUrl;
        },
        addRow() {
            this.$refs.gridview.addRowStruct({
                TCO_COMPANY_PK: 123,
                STRG_ID: 'tring-id',
                STRG_NAME: 'string name',
                USE_YN: 'Y',
                STORAGE_TYPE: 'type1'
            });
        },
        onTotalRows(p_rows) {
            this.totalRows = p_rows
        },
        cellBeginEditEvent: function (event) {
            let args = event.args;
            this.$refs.beginEdit.innerHTML = 'Event Type: cellbeginedit, Column: ' + args.datafield + ', Row: ' + (1 + args.rowindex) + ', Value: ' + args.value;
        },
        cellEndEditEvent: function (event) {
            let args = event.args;
            this.$refs.endEdit.innerHTML = 'Event Type: cellendedit, Column: ' + args.datafield + ', Row: ' + (1 + args.rowindex) + ', Value: ' + args.value;
        },
        myGridOnSort: function (event) {
            this.$refs.myPanel.clearcontent();
            let sortinformation = event.args.sortinformation;
            let sortdirection = sortinformation.sortdirection.ascending ? 'ascending' : 'descending';
            if (!sortinformation.sortdirection.ascending && !sortinformation.sortdirection.descending) {
                sortdirection = 'null';
            }
            let eventData = 'Triggered "sort" event <div>Column:' + sortinformation.sortcolumn + ', Direction: ' + sortdirection + '</div>';
            this.$refs.myPanel.prepend('<div style="margin-top: 5px;">' + eventData + '</div>');
        },

        loadData() {
            this.$refs.gridview.loadData();
        },
        freshData() {
            //this.$refs.gridview.Clear()
            //this.$refs.gridview.autoMakeSEQ('TCO_COMPANY_PK',1);
            //this.$refs.gridview.setCellValue('TCO_COMPANY_PK',1234567,64)
            //this.$refs.gridview.getCellValue('TCO_COMPANY_PK',0)
            //this.$refs.gridview.setCellSelected('STRG_NAME','new selected value')
            this.$refs.gridview.setValueColumn('STORAGE_TYPE', 'new selected value')
            //this.$refs.gridview.setValueColumnIfNull('STORAGE_TYPE','new selected value')
        }
    }
}
</script>

<style>
</style>
