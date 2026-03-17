<template>
    <v-container fluid v-resize="onResize">
        <v-row class="pt-1" dense>
            <v-col md="4">
                <v-row dense>
                    <v-col md="4">
                        <BaseDatePicker :pretoday="7" :label="$t('from_date')" v-model="fromDate" />
                    </v-col>
                    <v-col md="4">
                        <BaseDatePicker today :label="$t('to_date')" v-model="toDate" />
                    </v-col>
                    <v-col md="4">
                        <BaseSelect :label="$t('Report_YN')" :lstData="listReports" v-model="reportYN" item-value="CODE"
                            item-text="NAME" :text_all="$t('all')" />
                    </v-col>
                    <v-col md="6">
                        <BaseInput :label="$t('search')" v-model="txtSearch"/>
                    </v-col>
                    <v-col md="6">
                        <GwFlexBox justify="end">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch()" />
                            <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onConfirm()" />
                        </GwFlexBox>
                    </v-col>
                    <v-col md="12">
                        <BaseGridView ref="grdError" :setting="true" :height="limitHeight" :header="headerGrdData"
                            selectionmode="singlerow" @cellClickData="onCellClickGridLeft" sel_procedure="TES_SEL_FLLO010_NOCACHE"
                            :filter_paras="[txtSearch, reportYN, fromDate, toDate]" />
                    </v-col>
                </v-row>
            </v-col>
            <v-col md="8">
                <v-row dense>
                    <v-col md="12">
                        <BaseTextarea readonly rows="5" :label="$t('Content')" v-model="content" />
                    </v-col>
                    <v-col md="12">
                        <GwFlexBox justify="end">
                            <BaseButton icon_type="download" :btn_text="$t('download_image')" @onclick="onDownloadImg" />
                        </GwFlexBox>
                    </v-col>
                    <v-col md="12" class="mt-5">
                        <v-img contain max-height="500" :src="_getImageUrlFromBase64(base64)" />
                    </v-col>
                </v-row>
            </v-col>
        </v-row>
    </v-container>
</template>
  
<script>
export default {
    layout: "default",
    middleware: "user",
    components: {

    },

    data: () => ({
        grdError: [],
        headerGrdData: [],
        txtSearch: null,
        listReports: [
            {
                NAME: 'Yes',
                CODE: 'Y',
            },
            {
                NAME: 'No',
                CODE: 'N',
            },
        ],
        fromDate: null,
        pk: null,
        reportYN: "N",
        base64: null,
        content: null,
        title: null,
    }),

    mounted() {
        this.onResize();
    },

    created() {
        this.initHeaderList();
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        heightGrdError() { return this.windowHeight * 0.78 },
    },

    watch: {},
    methods: {

        onSearch() {
            this.$refs.grdError.loadData();
        },
        async onConfirm() {
            let getSelectedRows = this.$refs.grdError.getSelectedRows()
            if (getSelectedRows.length && getSelectedRows[0].REPORT_YN == "N") {
                this._callProcedure("TES_UPD_FLLO010", [getSelectedRows[0].PK]).then(res => {
                    this.showNotification("success", this.$t("success"));
                    this.onSearch();
                });
            }
            else {
                this.showNotification("danger", this.$t("report_confirmed"));
            }
        },
        onCellClickGridLeft(item) {
            this.pk = item.PK;
            this.title = item.TITLE;
            this.content = item.CONTENT;
            this.base64 = item.FILE_DATA_BASE64;
        },

        async initHeaderList() {
            this.headerGrdData = [
                { dataField: 'PROJECT_ID', caption: this.$t('Project_ID'), allowEditing: false, width: 80 },
                { dataField: 'TITLE', caption: this.$t('Title'), allowEditing: false, width: 250 },
            ]
        },

        async onDownloadImg() {
            await saveAs(this._base64StringToBlobFile(this.base64, "image/png"), [this.title]);
        }

        // openImage(base64) {
        //     const blobUrl = URL.createObjectURL(this._base64StringToBlobFile(this.base64, "image/png"));
        //     window.open(blobUrl, '_blank');
        // },
    }
}
</script>
  
