<template>
    <v-container fluid class="px-0 py-0">
        <v-row dense class="mt-3">
            <v-col md="2" sm="6">
                <DatePicker dense hide-details :label="$t('from_receive_date')" :defaultType="'startOfMonth'"
                    @returnValue="modelVal.dtFromReceive = $event" :disabled="isProcessing" :loading="isProcessing">
                </DatePicker>
            </v-col>
            <v-col md="2" sm="6">
                <DatePicker dense hide-details :label="$t('to_receive_date')" :defaultType="'today'"
                    @returnValue="modelVal.dtToReceive = $event" :disabled="isProcessing" :loading="isProcessing">
                </DatePicker>
            </v-col>
            <v-col md="3" sm="12">
                <v-text-field dense hide-details clearable :disabled="isProcessing" :loading="isProcessing"
                    :label="$t('client_no')" v-model="modelVal.txtClientNo" @keypress.enter="onClick('search')">
                </v-text-field>
            </v-col>
            <v-col md="3" sm="12">
                <v-text-field dense hide-details clearable :disabled="isProcessing" :loading="isProcessing"
                    :label="$t('item')" v-model="modelVal.txtItem" @keypress.enter="onClick('search')">
                </v-text-field>
            </v-col>
            <v-col md="2" sm="4">
                <v-select dense hide-details :disabled="isProcessing" :loading="isProcessing"
                    :label="$t('grade')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.gradeList"
                    v-model="modelVal.lstGrade"></v-select>
            </v-col>
        </v-row>
        <v-row dense class="mt-2">
            <v-col md="2" sm="6">
                <v-text-field dense hide-details clearable :disabled="isProcessing" :loading="isProcessing"
                    :label="$t('receiver')" v-model="modelVal.txtReceiver" @keypress.enter="onClick('search')">
                </v-text-field>
            </v-col>
            <v-col md="2" sm="6">
                <v-text-field dense hide-details clearable :disabled="isProcessing" :loading="isProcessing"
                    :label="$t('charger')" v-model="modelVal.txtCharger" @keypress.enter="onClick('search')">
                </v-text-field>
            </v-col>
            <v-col md="3" sm="4">
                <v-select dense hide-details :disabled="isProcessing" :loading="isProcessing"
                    :label="$t('open_close')" item-value="CODEKEY" item-text="CODEDESC"
                    :items="dataList.closeYNList" v-model="modelVal.lstCloseYN"></v-select>
            </v-col>
            <v-col md="3" sm="4">
                <v-select dense hide-details :disabled="isProcessing" :loading="isProcessing"
                    :label="$t('result_type')" item-value="CODEKEY" item-text="CODEDESC"
                    :items="dataList.resultTypeList" v-model="modelVal.lstResultType"></v-select>
            </v-col>
            <v-col md="2" sm="12" class="text-center">
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-btn dense icon tile :color="currentTheme" :loading="isProcessing" @click="onClick('search')"
                            v-on="on">
                            <v-icon>mdi-magnify</v-icon>
                        </v-btn>
                    </template>
<span>{{ $t("search") }}</span>
</v-tooltip>
<v-tooltip bottom>
    <template v-slot:activator="{ on }">
                        <v-btn dense icon tile color="success" :loading="isProcessing" @click="onClick('add')"
                            v-on="on">
                            <v-icon>mdi-plus-thick</v-icon>
                        </v-btn>
                    </template>
    <span>{{ $t("add") }}</span>
</v-tooltip>
<v-tooltip bottom>
    <template v-slot:activator="{ on }">
                        <v-btn dense icon tile color="primary" :loading="isProcessing" @click="onClick('save')"
                            v-on="on">
                            <v-icon>mdi-content-save</v-icon>
                        </v-btn>
                    </template>
    <span>{{ $t("save") }}</span>
</v-tooltip>
<v-tooltip bottom>
    <template v-slot:activator="{ on }">
                        <v-btn dense icon tile color="error" :loading="isProcessing" @click="onClick('delete')"
                            v-on="on">
                            <v-icon>mdi-delete</v-icon>
                        </v-btn>
                    </template>
    <span>{{ $t("delete") }}</span>
</v-tooltip>
</v-col>
</v-row>
<v-row dense class="mt-2">
    <v-col md="12" sm="12">
        <DataGridView ref="dataGrid" :auto_load="false" @is_process="isProcessing=$event" select_mode="MultipleHideBox" :max_height="this.windowHeight + 730" :header="this.dataList.headerGrid" @cellDblClick="onCellDbClick" sel_procedure="LG_SEL_9640010_1" upd_procedure="LG_UPD_9640010_1"
            :filter_paras="[
            this.modelVal.dtFromReceive,
            this.modelVal.dtToReceive,
            this.modelVal.txtClientNo,
            this.modelVal.txtReceiver,
            this.modelVal.txtCharger,
            this.modelVal.lstResultType,
            this.modelVal.txtItem,
            this.modelVal.lstCloseYN,
            this.modelVal.lstGrade,
          ]" :update_paras="this.dataList.updateParasGrid" />
    </v-col>
</v-row>
<ReceiverEmployeeDialog ref="receiverEmployeeDialog" @callBackData="mappingReceiverEmployee">
</ReceiverEmployeeDialog>
<PartnerDialog ref="partnerDialog" @callBackData="mappingPartner" :selPartnerType="'00'"></PartnerDialog>
<ItemLogisticDialog ref="itemLogisticDialog" @callBackData="mappingItemLogistic" :selItemGroup="108"></ItemLogisticDialog>
<ChargerEmployeeDialog ref="chargerEmployeeDialog" @callBackData="mappingChargerEmployee">
</ChargerEmployeeDialog>
<ContentDialog ref="contentDialog" @callBackData="mappingContentDialog" :maxlength="'160'" :rows="'10'"></ContentDialog>
</v-container>
</template>

<script>
    export default {
        layout: "default",
        middleware: "user",
        components: {
            DataGridView: () =>
                import ("@/components/control/DataGridView"),
            DatePicker: () =>
                import ("@/components/control/DatePicker"),
            ReceiverEmployeeDialog: () =>
                import ("@/components/dialog/EmployeeDialog"),
            PartnerDialog: () =>
                import ("@/components/dialog/PartnerDialog"),
            ItemLogisticDialog: () =>
                import ("@/components/dialog/ItemLogisticDialog"),
            ChargerEmployeeDialog: () =>
                import ("@/components/dialog/EmployeeDialog"),
            ContentDialog: () =>
                import ("@/components/dialog/ContentDialog"),
        },

        data: () => ({
            dataList: {
                resultTypeList: [],
                closeYNList: [],
                gradeList: [],
                closeYNGridList: [],
                complainTypeGridList: [],
                resultTypeGridList: [],
                monthCheckingTypeGridList: [],
                factoryGridList: [],
                reasonDeptGridList: [],
                exposeDeptGridList: [],
                gradeGridList: [],
                headerGrid: [],
                updateParasGrid: [],
            },
            modelVal: {
                lstCloseYN: null,
                lstResultType: null,
                lstGrade: null,
                dtFromReceive: null,
                dtToReceive: null,
                txtClientNo: null,
                txtItem: null,
                txtReceiver: null,
                txtCharger: null,
            },
        }),

        computed: {
            user() {
                return this.$store.getters["auth/user"];
            },
        },

        async created() {
            this.initView();
            this.initViewAsync();
        },

        methods: {
            onClick(obj) {
                switch (obj) {
                    case "search":
                        this.$refs.dataGrid.loadData();
                        break;
                    case "add":
                        this.$refs.dataGrid.addRowStruct({
                            },
                            0
                        );
                        break;
                    case "save":
                        this.$refs.dataGrid.saveData();
                        break;
                    case "delete":
                        this.$refs.dataGrid.deleteRows();
                        break;
                }
            },

            onCellDbClick(row) {
                switch (row.column.dataField) {
                    case "RECEIVER_NAME":
                        this.$refs.receiverEmployeeDialog.dialogIsShow = true;
                        break;
                    case "PARTNER_NAME":
                        this.$refs.partnerDialog.dialogIsShow = true;
                        break;
                    case "PARTNER_ITEM_NAME":
                        this.$refs.itemLogisticDialog.dialogIsShow = true;
                        break;
                    case "CHARGER_NAME":
                        this.$refs.chargerEmployeeDialog.dialogIsShow = true;
                        break;
                    case "PROCESS_CONTENT":
                        this.$refs.contentDialog.dialogIsShow = true;
                        this.$refs.contentDialog.modelVal.txtContent = this.$refs.dataGrid.selectedRows.selectedRowsData[0].PROCESS_CONTENT;
                        break;
                }
            },

            mappingReceiverEmployee(item) {
                this.$refs.dataGrid.setCellValue(
                    "RECEIVER_NAME",
                    item.EMP_ID + "-" + item.FULL_NAME,
                    this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK,
                    "PK"
                );
                this.$refs.dataGrid.setCellValue(
                    "RECEIVER_PK",
                    item.PK,
                    this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK,
                    "PK"
                );
                this.$refs.dataGrid.reRender();
            },

            mappingPartner(item) {
                this.$refs.dataGrid.setCellValue(
                    "PARTNER_NAME",
                    item.PARTNER_ID + "-" + item.PARTNER_NAME,
                    this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK,
                    "PK"
                );
                this.$refs.dataGrid.setCellValue(
                    "PARTNER_PK",
                    item.PK,
                    this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK,
                    "PK"
                );
                this.$refs.dataGrid.reRender();
            },

            mappingItemLogistic(item) {
                this.$refs.dataGrid.setCellValue(
                    "PARTNER_ITEM_NAME",
                    item.ITEM_NAME,
                    this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK,
                    "PK"
                );
                this.$refs.dataGrid.setCellValue(
                    "PARTNER_ITEM_NAME_PK",
                    item.PK,
                    this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK,
                    "PK"
                );
                this.$refs.dataGrid.reRender();
            },

            mappingChargerEmployee(item) {
                this.$refs.dataGrid.setCellValue(
                    "CHARGER_NAME",
                    item.EMP_ID + "-" + item.FULL_NAME,
                    this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK,
                    "PK"
                );
                this.$refs.dataGrid.setCellValue(
                    "CHARGER_PK",
                    item.PK,
                    this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK,
                    "PK"
                );
                this.$refs.dataGrid.reRender();
            },

            mappingContentDialog(item) {
                if (this.$refs.dataGrid.selectedRows.selectedRowsData[0].PROCESS_CONTENT != item) {
                    this.$refs.dataGrid.setCellValue("PROCESS_CONTENT", item, this.$refs.dataGrid.selectedRows.selectedRowsData[0].PK, "PK");
                    this.$refs.dataGrid.reRender();
                }
            },

            async initViewAsync() {
                let factoryGridList = await this._getAllFactory(this.user.PK);
                for (let i = factoryGridList.length - 1; i >= 0; i--) {
                    this.dataList.factoryGridList.unshift({
                        CODEKEY: factoryGridList[i]["PK"],
                        CODEDESC: factoryGridList[i]["TEXT"]
                    });
                }

                let reasonDeptGridList = await this._getOrg(this.user.TCO_COMPANY_PK != null ? this.user.TCO_COMPANY_PK : 0);
                for (let i = reasonDeptGridList.length - 1; i >= 0; i--) {
                    this.dataList.reasonDeptGridList.unshift({
                        CODEKEY: reasonDeptGridList[i]["PK"],
                        CODEDESC: reasonDeptGridList[i]["TEXT"]
                    });
                }

                let exposeDeptGridList = await this._getOrg(this.user.TCO_COMPANY_PK != null ? this.user.TCO_COMPANY_PK : 0);
                for (let i = exposeDeptGridList.length - 1; i >= 0; i--) {
                    this.dataList.exposeDeptGridList.unshift({
                        CODEKEY: exposeDeptGridList[i]["PK"],
                        CODEDESC: exposeDeptGridList[i]["TEXT"]
                    });
                }
            },

            initView() {
                this.dataList.resultTypeList = [{
                    CODEKEY: null,
                    CODEDESC: "Select All",
                }, {
                    CODEKEY: "Client reply",
                    CODEDESC: "1. Client reply",
                }, {
                    CODEKEY: "Claim",
                    CODEDESC: "2. Claim",
                }, {
                    CODEKEY: "Cancel Issue",
                    CODEDESC: "3. Cancel Issue",
                }, {
                    CODEKEY: "No 8D",
                    CODEDESC: "4. No 8D",
                }, ];

                this.dataList.closeYNList = [{
                    CODEKEY: null,
                    CODEDESC: "Select All",
                }, {
                    CODEKEY: "N",
                    CODEDESC: "Close",
                }, {
                    CODEKEY: "Y",
                    CODEDESC: "Open",
                }, ];

                this.dataList.gradeList = [{
                    CODEKEY: null,
                    CODEDESC: "Select All",
                }, {
                    CODEKEY: "A",
                    CODEDESC: "1. A",
                }, {
                    CODEKEY: "B",
                    CODEDESC: "2. B",
                }, {
                    CODEKEY: "C",
                    CODEDESC: "3. C",
                }, {
                    CODEKEY: "D",
                    CODEDESC: "4. D",
                }, ];

                let complainTypeGridList = [{
                    CODEKEY: "New",
                    CODEDESC: "1. New",
                }, {
                    CODEKEY: "Reccurence",
                    CODEDESC: "2. Reccurence",
                }, ];
                for (let i = complainTypeGridList.length - 1; i >= 0; i--) {
                    this.dataList.complainTypeGridList.unshift({
                        CODEKEY: complainTypeGridList[i]["CODEKEY"],
                        CODEDESC: complainTypeGridList[i]["CODEDESC"],
                    });
                }

                let resultTypeGridList = [{
                    CODEKEY: "Client reply",
                    CODEDESC: "1. Client reply",
                }, {
                    CODEKEY: "Claim",
                    CODEDESC: "2. Claim",
                }, {
                    CODEKEY: "Cancel Issue",
                    CODEDESC: "3. Cancel Issue",
                }, {
                    CODEKEY: "No 8D",
                    CODEDESC: "4. No 8D",
                }, ];
                for (let i = resultTypeGridList.length - 1; i >= 0; i--) {
                    this.dataList.resultTypeGridList.unshift({
                        CODEKEY: resultTypeGridList[i]["CODEKEY"],
                        CODEDESC: resultTypeGridList[i]["CODEDESC"],
                    });
                }

                let monthCheckingTypeGridList = [{
                    CODEKEY: "OK",
                    CODEDESC: "OK",
                }, {
                    CODEKEY: "NG",
                    CODEDESC: "NG",
                }, ];
                for (let i = monthCheckingTypeGridList.length - 1; i >= 0; i--) {
                    this.dataList.monthCheckingTypeGridList.unshift({
                        CODEKEY: monthCheckingTypeGridList[i]["CODEKEY"],
                        CODEDESC: monthCheckingTypeGridList[i]["CODEDESC"],
                    });
                }

                let closeYNGridList = [{
                    CODEKEY: "N",
                    CODEDESC: "Close",
                }, {
                    CODEKEY: "Y",
                    CODEDESC: "Open",
                }, ];
                for (let i = closeYNGridList.length - 1; i >= 0; i--) {
                    this.dataList.closeYNGridList.unshift({
                        CODEKEY: closeYNGridList[i]["CODEKEY"],
                        CODEDESC: closeYNGridList[i]["CODEDESC"],
                    });
                }

                let gradeGridList = [{
                    CODEKEY: "A",
                    CODEDESC: "1. A",
                }, {
                    CODEKEY: "B",
                    CODEDESC: "2. B",
                }, {
                    CODEKEY: "C",
                    CODEDESC: "3. C",
                }, {
                    CODEKEY: "D",
                    CODEDESC: "4. D",
                }, ];
                for (let i = gradeGridList.length - 1; i >= 0; i--) {
                    this.dataList.gradeGridList.unshift({
                        CODEKEY: gradeGridList[i]["CODEKEY"],
                        CODEDESC: gradeGridList[i]["CODEDESC"],
                    });
                }

                this.dataList.headerGrid = [{
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    allowEditing: false,
                }, {
                    dataField: "CLIENT_NO",
                    caption: this.$t("client_no"),
                    allowEditing: true,
                }, {
                    dataField: "RECEIVE_DT",
                    caption: this.$t("receive_dt"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "RECEIVER_NAME",
                    caption: this.$t("receiver_name"),
                    allowEditing: false,
                }, {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    allowEditing: false,
                }, {
                    dataField: "PARTNER_ITEM_NAME",
                    caption: this.$t("partner_item_name"),
                    allowEditing: false,
                }, {
                    dataField: "COMPLAIN_CONTENT",
                    caption: this.$t("complain_content"),
                    allowEditing: true,
                }, {
                    dataField: "QTY",
                    caption: this.$t("qty"),
                    allowEditing: true,
                }, {
                    dataField: "COMPLAIN_TYPE",
                    caption: this.$t("complain_type"),
                    allowEditing: true,
                    lookup: {
                        dataSource: this.dataList.complainTypeGridList,
                        valueExpr: "CODEKEY",
                        displayExpr: "CODEDESC",
                    },
                }, {
                    dataField: "CHARGER_NAME",
                    caption: this.$t("charger_name"),
                    allowEditing: false,
                }, {
                    dataField: "PROCESS_CONTENT",
                    caption: this.$t("process_content"),
                    width: 500,
                    allowEditing: true,
                }, {
                    dataField: "REPLY_DT_48H",
                    caption: this.$t("reply_dt_48h"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "REPLY_DT_7DAY",
                    caption: this.$t("reply_dt_7day"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "REPLY_DT_14DAY",
                    caption: this.$t("reply_dt_14day"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "LAST_REPLY_DT",
                    caption: this.$t("last_reply_dt"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "IR_SUBMIT_DT",
                    caption: this.$t("ir_submit_dt"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "IR_APPROVE_DT",
                    caption: this.$t("ir_approve_dt"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "RESULT_TYPE",
                    caption: this.$t("result_type"),
                    allowEditing: true,
                    lookup: {
                        dataSource: this.dataList.resultTypeGridList,
                        valueExpr: "CODEKEY",
                        displayExpr: "CODEDESC",
                    },
                }, {
                    dataField: "CLIENT_APPROVE_DT",
                    caption: this.$t("client_approve_dt"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "TERMINATE_DT",
                    caption: this.$t("terminate_dt"),
                    allowEditing: true,
                    dataType: "date",
                }, {
                    dataField: "MONTH_CHECKING_TYPE",
                    caption: this.$t("month_checking_type"),
                    allowEditing: true,
                    lookup: {
                        dataSource: this.dataList.monthCheckingTypeGridList,
                        valueExpr: "CODEKEY",
                        displayExpr: "CODEDESC",
                    },
                }, {
                    dataField: "CAR_EXTEND",
                    caption: this.$t("car_extend"),
                    allowEditing: true,
                }, {
                    dataField: "CLOSE_YN",
                    caption: this.$t("close_yn"),
                    allowEditing: true,
                    lookup: {
                        dataSource: this.dataList.closeYNGridList,
                        valueExpr: "CODEKEY",
                        displayExpr: "CODEDESC",
                    },
                }, {
                    dataField: "PFD",
                    caption: this.$t("pfd"),
                    allowEditing: true,
                }, {
                    dataField: "PFMEA",
                    caption: this.$t("pfmea"),
                    allowEditing: true,
                }, {
                    dataField: "CONTROL_PLAN",
                    caption: this.$t("control_plan"),
                    allowEditing: true,
                }, {
                    dataField: "STANDARD_BOOK",
                    caption: this.$t("standard_book"),
                    allowEditing: true,
                }, {
                    dataField: "W_PROCESS_CHECK",
                    caption: this.$t("w_process_check"),
                    allowEditing: true,
                }, {
                    dataField: "SIS",
                    caption: this.$t("sis"),
                    allowEditing: true,
                }, {
                    dataField: "MOLD_DRAWING",
                    caption: this.$t("mold_drawing"),
                    allowEditing: true,
                }, {
                    dataField: "TRIM_DRAWING",
                    caption: this.$t("trim_drawing"),
                    allowEditing: true,
                }, {
                    dataField: "GAGE_DRAWING",
                    caption: this.$t("gage_drawing"),
                    allowEditing: true,
                }, {
                    dataField: "WORKER_EDUCATION",
                    caption: this.$t("worker_education"),
                    allowEditing: true,
                }, {
                    dataField: "DEFECT_REASON",
                    caption: this.$t("defect_reason"),
                    allowEditing: true,
                }, {
                    dataField: "FACTORY_PK",
                    caption: this.$t("factory"),
                    allowEditing: true,
                    width: 150,
                    lookup: {
                        dataSource: this.dataList.factoryGridList,
                        valueExpr: "CODEKEY",
                        displayExpr: "CODEDESC",
                    },
                }, {
                    dataField: "REASON_DEPT_PK",
                    caption: this.$t("reason_dept"),
                    allowEditing: true,
                    lookup: {
                        dataSource: this.dataList.reasonDeptGridList,
                        valueExpr: "CODEKEY",
                        displayExpr: "CODEDESC",
                    },
                }, {
                    dataField: "EXPOSE_DEPT_PK",
                    caption: this.$t("expose_dept"),
                    allowEditing: true,
                    lookup: {
                        dataSource: this.dataList.exposeDeptGridList,
                        valueExpr: "CODEKEY",
                        displayExpr: "CODEDESC",
                    },
                }, {
                    dataField: "GRADE",
                    caption: this.$t("grade"),
                    allowEditing: true,
                    lookup: {
                        dataSource: this.dataList.gradeGridList,
                        valueExpr: "CODEKEY",
                        displayExpr: "CODEDESC",
                    },
                }, {
                    dataField: "GRADE_SCHEDULE",
                    caption: this.$t("grade_schedule"),
                    allowEditing: true,
                }, {
                    dataField: "TIMES",
                    caption: this.$t("times"),
                    allowEditing: true,
                }, ];

                this.dataList.updateParasGrid = [
                    "SEQ",
                    "CLIENT_NO",
                    "RECEIVE_DT",
                    "RECEIVER_NAME",
                    "PARTNER_NAME",
                    "PARTNER_ITEM_NAME",
                    "COMPLAIN_CONTENT",
                    "QTY",
                    "COMPLAIN_TYPE",
                    "CHARGER_NAME",
                    "PROCESS_CONTENT",
                    "REPLY_DT_48H",
                    "REPLY_DT_7DAY",
                    "REPLY_DT_14DAY",
                    "LAST_REPLY_DT",
                    "IR_SUBMIT_DT",
                    "IR_APPROVE_DT",
                    "RESULT_TYPE",
                    "CLIENT_APPROVE_DT",
                    "TERMINATE_DT",
                    "MONTH_CHECKING_TYPE",
                    "CAR_EXTEND",
                    "CLOSE_YN",
                    "PFD",
                    "PFMEA",
                    "CONTROL_PLAN",
                    "STANDARD_BOOK",
                    "W_PROCESS_CHECK",
                    "SIS",
                    "MOLD_DRAWING",
                    "TRIM_DRAWING",
                    "GAGE_DRAWING",
                    "WORKER_EDUCATION",
                    "DEFECT_REASON",
                    "FACTORY_PK",
                    "REASON_DEPT_PK",
                    "EXPOSE_DEPT_PK",
                    "GRADE",
                    "GRADE_SCHEDULE",
                    "TIMES",
                    "PK",
                    "RECEIVER_PK",
                    "PARTNER_PK",
                    "PARTNER_ITEM_NAME_PK",
                    "CHARGER_PK",
                ];
            },
        },
    };
</script>
