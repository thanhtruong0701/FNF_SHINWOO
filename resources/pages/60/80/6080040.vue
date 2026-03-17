<template>
<v-container fluid v-resize="onResize">
    <v-row dense>
        <v-col cols="12">
            <div class="d-flex justify-end">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew')" :disabled="isProcessing" />
                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave')" :disabled="isProcessing" />
                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete')" :disabled="isProcessing" />
                <BaseButton icon_type="process" :btn_text="$t('load')" @onclick="onClickButton('btnCopy')" :disabled="isProcessing" />
                <BaseButton icon_type="excel" :btn_text="$t('report')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" />
            </div>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="2">
            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
        </v-col>
        <v-col cols="2" class="pl-3">
            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" @change="getHeaderList" />
        </v-col>
        <v-col cols="2" class="pl-2">
            <BaseDatePicker outlined default month :label="$t('month')" v-model="selectedDate" />
        </v-col>
        <v-col cols="3">
            <BaseInput outlined :label="$t('item')" v-model="txtItem" />
        </v-col>
    </v-row>
    <v-row dense >
        <v-col cols="12">
            <DataGridView select_mode="Single" v-show="false" ref="idGridDetails" :header="[
                    { dataField: 'PL_CD', caption: this.$t('pl_code'), allowEditing: false, width: 100, },
                    { dataField: 'GROUP_NAME', caption: this.$t('group_name'), allowEditing: false, width: 100 },
                    { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, width: 250 },
                    { dataField: 'STD_YM', caption: this.$t('month'), allowEditing: false, width: 150 },
                    { dataField: 'VALUES_COM', caption: this.$t('values_com'), allowEditing: false, width: 150 },

                ]" :max_height="limitHeight" sel_procedure="AC_SEL_6080040_NOCACHE" upd_procedure="AC_UPD_6080040" :filter_paras="[ selectedCompany, selectedDate, txtItem,
                    lstBizPlace
                    ]" :update_paras="[ 'PK', 'ITEM_CODE', 'ITEM_NAME', 'STD_YM', 'VALUES_COM', 'TAC_COST_COMPONENT_PK', 'TLG_IT_ITEM_PK', 'TAC_ABPL_PK', 'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK'
                    ]" @onRowPrepared="onRowPrepared" @callSaveResult="onClickButton('btnOnSearch')" />
        </v-col> 
        <v-col cols="12">
            <DataGridView select_mode="Single" ref="grdAllocateInfor" :header="header_Name" :max_height="limitHeight-20" sel_procedure="AC_SEL_6080040_V1_NOCACHE" :filter_paras="[selectedCompany, selectedDate,txtItem,
            lstBizPlace ]" @onRowPrepared="onRowPrepared" @cellClick="selectionChanged" @row-updated='onChangGrid' @openpopup="openPLDialog"/>
        </v-col>
    </v-row>
    <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
    <cost-center-dialog ref="refPLCenterDebit" :companyPK="selectedCompany" @returnData="mappingPLDebitCenter"></cost-center-dialog>
    <confirm-dialog ref="dlg_Process" @onConfirm="On_CallBack_Data(...arguments, 'btnDelete')"></confirm-dialog>
</v-container>
</template>

<script>
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import moment from "moment";
export default {
    layout: 'default',
    middleware: 'user',
    components: {
        DateControl: () => import("@/components/control/DateControl"),
        FreeItemDialog,
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog")
    },
    data() {
        return {
            selectedCompany: "",
            companyList: [],
            selectedDate: '',
            txtItem: '',
            dynamicHeaders: [],
            header_Acc: [],
            header_Name: [],
            header_pk: null,
            selectList: [],
            txt_item_pk: null,
            bizPlaceList: [],
            lstBizPlace: '',
        }
    },
    watch: {
        selectedCompany(val) {
            if (val) {
                this.getHeaderList();
                this.getBizPlace();
            }
        }
    },
    created() {
        console.clear();
        this.getListCodes();
        // this.getDynamicHeaders();
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 200;
        },
    },
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
    },
    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK;
        },
        async getHeaderList() {
            const dso_account_list = {
                type: "list",
                selpro: "AC_SEL_6080040_HEADER",
                para: ['', this.selectedCompany, this.lstBizPlace],
            };
            this.header_Acc = await this._dsoCall(dso_account_list, "select", false);
            //console.log( this.header_Acc)
            if (this.header_Acc.length > 0) {
                this.grdAllocateInfor();
            }
        },
        onRowPrepared(e) {
            if (e.rowType === "data") {
                if (e.data.COLOR == '1' || e.data.COLOR == '2') {
                    e.rowElement.style.fontWeight = "bold";
                }
            }
        },

        async onClickButton(obj) {
            switch (obj) {
                case 'btnOnSearch':
                    this.$refs.grdAllocateInfor.loadData();
                    this.$refs.idGridDetails.loadData();

                    break;
                case 'btnAddNew':
                    this.$refs.grdAllocateInfor.reRender();
                    this.$refs.idGridDetails.reRender();
                    this.$refs.refFreeItemDialog.dialogIsShow = true;
                    break;
                case 'btnSave':
                    this.$refs.idGridDetails.saveData();
                    // setTimeout(() => {
                    //     this.$refs.grdAllocateInfor.loadData();
                    // }, 1000);
                    break;
                case 'btnDelete':
                    this.txt_item_pk = this.selectList.TLG_IT_ITEM_PK
                    this.$refs.dlg_Process.showConfirm(this.$t("do_you_want_to_delete"));
                    break;
                case 'btnCopy':
                    this.onCopy();
                    break;
                case 'btnPrint':
                    this.onPrint();
                    break;

            }
        },
        async onChangGrid(row, colName) {
            console.log(row);
            console.log(colName);
            let l_pk = null;
            let l_header_pk = null;
            let l_TAC_COST_COMPONENT_PK = null;
            //console.log(row);
            //console.log(colName);

            for (let i = 0; i < this.$refs.idGridDetails.getDataSource().length; i++) {
                l_header_pk = "SUM" + "(" + "COL" + this.$refs.idGridDetails.getDataSource()[i].TAC_COST_COMPONENT_PK + "_5" + ")"; //header name 
                l_pk = "SUM" + "(" + "COL" + this.$refs.idGridDetails.getDataSource()[i].TAC_COST_COMPONENT_PK + ")"; //header name
                l_TAC_COST_COMPONENT_PK = row.data.TAC_COST_COMPONENT_PK;
                let txt_header_value = row.data[l_header_pk];
                let l_data_pk = row.data[l_pk];
                if (l_data_pk === "" || l_data_pk === undefined || l_data_pk === 0 || l_data_pk === null) {

                    console.log('cut : ' + colName.substring(7, 8));
                    let l_tmp_pk = colName.substring(7, 8);
                    // console.log('tmp : ' + l_tmp_pk);
                    let l_tmp_value = "SUM" + "(" + "COL" + l_tmp_pk + "_5" + ")";
                    l_tmp_value = row.data[l_tmp_value];
                    this.$refs.idGridDetails.addRowStruct({
                        PK: "",
                        TCO_COMPANY_PK: this.selectedCompany,
                        ITEM_CODE: row.data.ITEM_CODE,
                        ITEM_NAME: row.data.ITEM_NAME,
                        GROUP_NAME: row.data.GROUP_NAME,
                        STD_YM: this.selectedDate,
                        TAC_COST_COMPONENT_PK: l_tmp_pk,
                        VALUES_COM: l_tmp_value,
                        TLG_IT_ITEM_PK: row.data.TLG_IT_ITEM_PK,
                        TAC_ABPL_PK: row.data.TAC_ABPL_PK,
                        PL_CD: row.data.PL_CD,
                        TCO_BUSPLACE_PK: this.lstBizPlace
                    });
                    return;
                } else if (colName === l_header_pk) {
                    this.$refs.idGridDetails.setCellValue("VALUES_COM", txt_header_value, row.data[l_pk]);
                    this.$refs.idGridDetails.setCellValue("_rowstatus", txt_header_value, 'u');
                    return;
                }
            }
        },
        callBackFreeItem(objData) {
            if (objData) {
                let l_data = this.$refs.grdAllocateInfor.getDataSource();
                objData.forEach(item => {
                    let insertRow = {};
                    insertRow.PK = ''; //this._uniqueID();
                    insertRow.GROUP_NAME = item.ITEMGRP_NAME;
                    insertRow.ITEM_CODE = item.ITEM_CODE;
                    insertRow.ITEM_NAME = item.ITEM_NAME;
                    insertRow.STD_YM = this.selectedDate;
                    insertRow.TAC_COST_COMPONENT_PK = 0;
                    insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
                    insertRow.TAC_ABPL_PK = null;
                    insertRow._rowstatus = 'i'
                    l_data.unshift(insertRow);
                });
                this.$refs.grdAllocateInfor.setDataSource(l_data);
                this.$refs.idGridDetails.setDataSource(l_data);
            }
        },
        openPLDialog(row) {
            this.itemClickRow = row;
            this.multiSelectMode = false;
            if (row.column.dataField == "PL_CD") {
                this.$refs.refPLCenterDebit.dialogIsShow = true;
            }
        },
        async mappingPLDebitCenter(item) {
            //console.log(item);
            this.$refs.grdAllocateInfor.setCellSelected("TAC_ABPL_PK", item.PK, this.itemClickRow.data.PK);
            this.$refs.grdAllocateInfor.setCellSelected("PL_CD", item.NAME);
            var l_item_pk = this.itemClickRow.data.TLG_IT_ITEM_PK;
            var l_month = this.itemClickRow.data.STD_YM;
            for (let i = 0; i < this.$refs.idGridDetails.getDataSource().length; i++) {
                var l_data = this.$refs.idGridDetails.getDataSource()[i];
                let l_header_pk = "SUM" + "(" + "COL" + l_data.TAC_COST_COMPONENT_PK + ")";
                let l_pk = this.itemClickRow.data[l_header_pk];
                if (this.itemClickRow.data._rowstatus == 'u' && l_data.TLG_IT_ITEM_PK == l_item_pk && l_data.STD_YM == l_month) {
                    this.$refs.idGridDetails.setCellValue("TAC_ABPL_PK", item.PK, l_pk);
                    this.$refs.idGridDetails.setCellValue("PL_CD", item.NAME, l_pk);
                    this.$refs.idGridDetails.setCellValue("_rowstatus", 'u', l_pk);
                }
                if (this.itemClickRow.data._rowstatus == 'i' && l_data.PK == '' && l_data.TLG_IT_ITEM_PK == l_item_pk && l_data.STD_YM == l_month) {
                    let userIdx = this.$refs.idGridDetails.getDataSource().findIndex((d) => d["TLG_IT_ITEM_PK"] == l_item_pk);
                    this.$refs.idGridDetails.getDataSource()[userIdx].TAC_ABPL_PK = item.PK;
                    this.$refs.idGridDetails.getDataSource()[userIdx].PL_CD = item.NAME;
                    let idGridDetails = this.$refs.idGridDetails.getControl();
                    await idGridDetails.instance.saveEditData();
                }
            }
        },
        selectionChanged({
            data
        }) {
            this.selectList = data;
        },
        async getBizPlace() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async onCopy() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6080040_COPY",
                para: [this.selectedDate, this.selectedCompany, this.lstBizPlace]
            };
            const result = await this._dsoCall(dso, "process", false);
            var return_msg = result[0].RETURN_ID;
            if (return_msg == 0) {
                var MSG_ERR = "Fail! .";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            } else {
                this.showNotification("success", this.$t(return_msg), "", 1000);
            }
            this.onClickButton('btnOnSearch')
            //await this.$refs.idGridDetails.loadData();
            //await this.$refs.grdAllocateInfor.loadData();
        },
        async On_CallBack_Data(rtnMess, confirmYN, type) {
            if (confirmYN == true) {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6080040_DELETE",
                    para: [this.txt_item_pk, this.selectedDate]
                };
                const result = await this._dsoCall(dso, "process", false);
                var return_msg = result[0].RETURN_ID;
                if (return_msg == 0) {
                    var MSG_ERR = "Fail! .";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                } else {
                    this.showNotification("success", this.$t(return_msg), "", 1000);
                }
                await this.$refs.idGridDetails.loadData();
                await this.$refs.grdAllocateInfor.loadData();
            }
        },
        //===========================================================================================================
        grdAllocateInfor() {
            //console.log(this.header_Acc);
            const self = this;
            let head2 = [];
            this.header1 = [{
                    dataField: 'PL_CD',
                    caption: this.$t('pl_code'),
                    width: 150,
                    cellTemplate: "popup",
                    allowEditing: false,
                },
                {
                    dataField: 'GROUP_NAME',
                    caption: this.$t('group_name'),
                    allowEditing: false,
                    width: 180
                },
                {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('item_code'),
                    allowEditing: false,
                    width: 120
                },
                {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('item_name'),
                    allowEditing: false,
                    width: 250
                },
                {
                    dataField: 'STD_YM',
                    caption: this.$t('month'),
                    allowEditing: false,
                    width: 80
                }
            ];

            let header_nm_main = "";
            let header_datafield = "";
            for (let i = 0; i < this.header_Acc.length; i++) {

                header_nm_main = this.header_Acc[i].COMPONENT_NM.trim();
                header_datafield = "SUM" + "(" + "COL" + this.header_Acc[i].PK + "_5" + ")";

                head2 = [];
                head2 = [{
                        dataField: header_datafield,
                        caption: this.$t(header_nm_main),
                        editable: true,
                        cssClass: "cell-align-right",
                        width: 100,
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, 2)}`;
                        },
                    },

                ];
                this.header1 = this.header1.concat(head2);
            }
            this.header_Name = this.header1;
        },
        async onPrint() {
            let report_path = "report/60/80/rpt_6080040_Allocate_Infor.xlsx";
            let excel = [];

            let hiddenCols = [];

            let headerRows = [];
            let header1 = ["PL Code", "Group Name", "Item Code", "Item Name", "Month"];
            for (let i = 0; i < this.header_Acc.length; i++) {
                //header_nm_main = this.header_Acc[i].COMPONENT_NM.trim();
                //header_datafield = "SUM"+"("+"COL" + this.header_Acc[i].PK + "_5" + ")";
                header1.push(this.header_Acc[i].COMPONENT_NM.trim())
            }
            headerRows[0] = header1;
            console.log(headerRows);

            let l_prinf_date = moment().format("DD/MM/YYYY");
            let l_month = "Month : " + moment(this.selectedDate).format("MM/YYYY");
            var Company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            let l_company = Company_info.TEXT;
            excel = [{
                sheet: 1,
                insertRange: [{
                        range: "A1:V4",
                        data: {
                            COMPANY: l_company,
                            PRINF_DATE: l_prinf_date,
                            MONTH: l_month
                        }
                    }, //header
                ],
                insertHeader: [{
                    startRow: 6,
                    column: "F", // cái này để copy cell+style ra cho nhung cot phia sau
                    merge: "row", // merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                    data: headerRows,
                }, ],
                insertRows: [{
                    startRow: 7,
                    by: "index",
                    column: "F",
                    proc: "AC_RPT_6080040_V1",
                    params: [
                        this.selectedCompany,
                        this.selectedDate,
                        this.txtItem
                    ],
                }, ],
            }, ];
            const res = await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                    template: report_path,
                    excel: JSON.stringify(excel)
                },
            });

            let file_nm =
                "rpt_6080040_Allocate_Infor" + "_" + this.user.USER_ID + ".xlsx";
            if (res && res.size > 0) {
                this._ExcelSaveAs(res, file_nm);
            } else {
                this.showNotification(
                    "danger",
                    this.$t("fail_to_export_report"),
                    "",
                    4000
                );
            }
        },

    }

}
</script>
