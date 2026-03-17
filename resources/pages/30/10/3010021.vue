<template>
    <v-container fluid v-resize="onResize">
        <v-card class="px-5 py-3 mb-3">
            <v-row class="pt-1" dense>
                <v-col md="3">
                    <BaseInput readonly :label="$t('supplier')" v-model="searchModelVal.txtSupplierNM"
                        :placeholder="$t('doubleclick_to_get_data')"
                        @dblClick="$refs.refSearchPartner.dialogIsShow = true">
                        <template v-slot:append>
                            <div class="d-flex">
                                <BaseIcon icon_size icon_type="popup" @click="$refs.refSearchPartner.dialogIsShow = true" class="mr-2" />
                                <BaseIcon icon_size icon_type="reset" @click="searchModelVal.txtSupplierNM = null, searchModelVal.txtSupplierPK = null" />
                            </div>
                        </template>
                    </BaseInput>
                </v-col>
                <v-col md="2">
                    <BaseSelect :label="$t('price_type')" v-model="searchModelVal.lstPriceType"
                        :lstData="searchDataList.priceTypeList" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col md="2">
                    <BaseSelect :label="$t('ccy')" v-model="searchModelVal.lstCCY"
                        :lstData="searchDataList.ccyList" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col md="2">
                    <BaseDatePicker start :label="$t('apply_from')" v-model="searchModelVal.dtApplyFrom" />
                </v-col>
                <v-col md="2">
                    <BaseDatePicker default :label="$t('apply_to')" v-model="searchModelVal.dtApplyTo" />
                </v-col>
                <v-col md="1">
                    <v-row justify="end">
                        <BaseButton icon_type="excel" :btn_text="$t('report')" @onclick="onClick('report')" :disabled="isProcessing" />
                    </v-row>
                </v-col>
                <v-col md="3">
                    <BaseSelect :label="$t('item_group')" v-model="searchModelVal.lstItemGroup"
                        :lstData="searchDataList.itemGroupList" item-text="CODEDESC" item-value="CODEKEY" />
                </v-col>
                <v-col md="2">
                    <BaseInput :label="$t('item')" v-model="searchModelVal.txtItem" />
                </v-col>
                <v-col md="2">
                    <BaseSelect :label="$t('factory')" v-model="searchModelVal.lstFactory"
                        :lstData="searchDataList.factoryList" item-text="TEXT" item-value="PK" />
                </v-col>
                <v-col md="1">
                    <BaseSelect :label="$t('active')" v-model="searchModelVal.lstActive"
                        :lstData="searchDataList.activeList" item-text="CODEDESC" item-value="CODEKEY" />
                </v-col>
                <v-col md="4">
                    <v-row justify="end">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')"
                            :disabled="isProcessing" />
                        <BaseButton icon_type="add" :btn_text="$t('add_row')" @onclick="onClick('add_row')"
                            :disabled="isProcessing" />
                        <BaseButton icon_type="copy" :btn_text="$t('add_row_copy')"
                            @onclick="onClick('add_row_copy')" :disabled="isProcessing" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('save')"
                            :disabled="isProcessing" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('delete')"
                            :disabled="isProcessing" />
                    </v-row>
                </v-col>
            </v-row>
        </v-card>
        <v-card class="px-5 py-3 mb-3">
            <v-row dense>
                <v-col md="12">
                    <table style="width: 100%">
                        <tr>
                            <td style="width: 17%">
                                <BaseInput readonly :label="$t('supplier')" v-model="setModelVal.txtSupplierNM"
                                    :placeholder="$t('doubleclick_to_get_data')"
                                    @dblClick="$refs.refSetPartner.dialogIsShow = true">
                                    <template v-slot:append>
                                        <div class="d-flex">
                                            <BaseIcon icon_size icon_type="popup" @click="$refs.refSetPartner.dialogIsShow = true" class="mr-2" />
                                            <BaseIcon icon_size icon_type="reset" @click="setModelVal.txtSupplierNM = null, setModelVal.txtSupplierPK = null" />
                                        </div>
                                    </template>
                                </BaseInput>
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('TCO_BUSPARTNER_PK', setModelVal.txtSupplierPK), $refs.dataGrid.setCellSelected('SUPPLIER', setModelVal.txtSupplierNM)" />
                            </td>
                            <td style="width: 1%;"></td>
                            <td style="width: 17%">
                                <BaseSelect :label="$t('po_type')" v-model="setModelVal.lstPOType"
                                    :lstData="setDataList.poTypeList" item-text="NAME" item-value="CODE" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('PO_TYPE', setModelVal.lstPOType)" />
                            </td>
                            <td style="width: 1%;"></td>
                            <td style="width: 17%">
                                <BaseSelect :label="$t('price_type')" v-model="setModelVal.lstPriceType"
                                    :lstData="setDataList.priceTypeList" item-text="NAME" item-value="CODE" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('PRICE_TYPE', setModelVal.lstPriceType)" />
                            </td>
                            <td style="width: 1%;"></td>
                            <td style="width: 17%">
                                <BaseDatePicker default :label="$t('apply_from')"
                                    v-model="setModelVal.dtApplyFrom" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('FROM_DT', setModelVal.dtApplyFrom)" />
                            </td>
                            <td style="width: 1%;"></td>
                            <td style="width: 17%">
                                <BaseDatePicker default :label="$t('apply_to')"
                                    v-model="setModelVal.dtApplyTo" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('TO_DT', setModelVal.dtApplyTo)" />
                            </td>
                        </tr>
                        <tr style="height: 40px; vertical-align: bottom;">
                            <td style="width: 17%">
                                <BaseSelect :label="$t('payment_term')" v-model="setModelVal.lstpaymentTerm"
                                    :lstData="setDataList.paymentTermList" item-text="NAME" item-value="CODE" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('PAYMENT_TERM', setModelVal.lstpaymentTerm)" />
                            </td>
                            <td style="width: 1%;"></td>
                            <td style="width: 17%">
                                <BaseSelect :label="$t('payment_method ')" v-model="setModelVal.lstPaymentMethod"
                                    :lstData="setDataList.paymentMethodList" item-text="NAME" item-value="CODE" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('PAYMENT_METHOD', setModelVal.lstPaymentMethod)" />
                            </td>
                            <td style="width: 1%;"></td>
                            <td style="width: 17%">
                                <BaseSelect :label="$t('ccy')" v-model="setModelVal.lstCCY"
                                    :lstData="setDataList.ccyList" item-text="NAME" item-value="CODE" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('CCY', setModelVal.lstCCY)" />
                            </td>
                            <td style="width: 1%;"></td>
                            <td style="width: 17%">
                                <BaseInput :label="$t('eta_rate')" v-model="setModelVal.txtExtRate" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('ST_EXT_RATE', setModelVal.txtExtRate)" />
                            </td>
                            <td style="width: 1%;"></td>
                            <td style="width: 17%">
                                <BaseInput :label="$t('income_days')" v-model="setModelVal.txtIncomeDays" />
                            </td>
                            <td>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.dataGrid.setCellSelected('INCOME_PLAN_DAYS', setModelVal.txtIncomeDays)" />
                            </td>
                        </tr>
                    </table>
                </v-col>
            </v-row>
        </v-card>
        <v-row dense>
            <v-col md="12">
                <DataGridView ref="dataGrid" @cellDblClick="onCellDblClick" select_mode="MultipleHideBox" :max_height="this.windowHeight - 365"
                    :header="headerGrid" sel_procedure="LG_SEL_3010021" upd_procedure="LG_UPD_3010021"
                    :filter_paras="[
                        this.searchModelVal.txtSupplierPK,
                        this.searchModelVal.lstPriceType,
                        this.searchModelVal.lstCCY,
                        this.searchModelVal.dtApplyFrom,
                        this.searchModelVal.dtApplyTo,
                        this.searchModelVal.lstItemGroup,
                        this.searchModelVal.txtItem,
                        this.searchModelVal.lstActive,
                        this.searchModelVal.lstFactory,
                    ]" :update_paras="[
                        'UOM',
                        'PRIORITY_SEQ',
                        'PO_TYPE',
                        'PRICE_TYPE',
                        'UNIT_PRICE',
                        'CCY',
                        'ST_EXT_RATE',
                        'INCOME_PLAN_DAYS',
                        'PAYMENT_TERM',
                        'PAYMENT_METHOD',
                        'FROM_DT',
                        'TO_DT',
                        'ACTIVE_YN',
                        'REMARK',
                        'TLG_IT_ITEM_PK',
                        'TCO_BUSPARTNER_PK',
                        'TLG_SUP_IT_PRICE_PK',
                        'TLG_PR_FACTORY_PK',
                    ]" />
            </v-col>
        </v-row>
        <PartnerDialog ref="refSearchPartner" @callBackData="returnSearchPartner" />
        <PartnerDialog ref="refSetPartner" @callBackData="returnSetPartner" />
        <PartnerDialog ref="refGridPartner" @callBackData="returnGridPartner" />
        <FreeItemDialog ref="refFreeItem" @callBackData="returnFreeItem" />
    </v-container>
</template>
<script>
    export default {
        layout: 'default',
        DataGridViewmiddleware: 'user',
        components: {
            PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
            FreeItemDialog: () => import("@/components/dialog/FreeItemDialog"),
        },
        data: () => ({
            searchDataList: {
                priceTypeList: [],
                ccyList: [],
                factoryList: [],
                activeList: [],
                itemGroupList: [],
                reportList: [],
            },
            searchModelVal: {
                txtSupplierPK: null,
                txtSupplierNM: null,
                txtItem: null,
                lstPriceType: null,
                lstCCY: null,
                lstActive: null,
                lstFactory: null,
                lstItemGroup: null,
                lstReport: null,
                dtApplyFrom: null,
                dtApplyTo: null,
            },
            setDataList: {
                priceTypeList: [],
                ccyList: [],
                activeList: [],
                poTypeList: [],
                paymentTermList: [],
                paymentMethodList: [],
            },
            setModelVal: {
                txtSupplierPK: null,
                txtSupplierNM: null,
                txtExtRate: null,
                txtIncomeDays: null,
                lstPOType: null,
                lstPriceType: null,
                lstpaymentTerm: null,
                lstCCY: null,
                lstActive: null,
                lstPaymentMethod: null,
                dtApplyFrom: null,
                dtApplyTo: null,
            },
            gridDataList: {
                priceTypeList: [],
                ccyList: [],
                poTypeList: [],
                paymentTermList: [],
                paymentMethodList: [],
                factoryList: [],
            },
        }),

        async created() {
            console.log(this.user);

            const commonCode = await this._getCommonCode2(["LGCM0130", "LGCM0100", "LGPO2001", "LGCM0120", "LGCM0110"], this.selectedCompany);
            const lstFactory = await this._getFactoryByCompanyUser(this.user.TCO_COMPANY_PK, this.user.PK, this.user.PR_LEVEL);
            
            this.searchDataList.priceTypeList = [...commonCode[0]];
            this.searchDataList.priceTypeList.unshift({CODE: null, NAME: this.$t("all")});
            this.setDataList.priceTypeList = [...commonCode[0]];
            this.gridDataList.priceTypeList = [...commonCode[0]];
            this.searchDataList.ccyList = [...commonCode[1]];
            this.searchDataList.ccyList.unshift({CODE: null, NAME: this.$t("all")});
            this.setDataList.ccyList = [...commonCode[1]];
            this.gridDataList.ccyList = [...commonCode[1]];
            this.setDataList.poTypeList = [...commonCode[2]];
            this.gridDataList.poTypeList = [...commonCode[2]];
            this.setDataList.paymentTermList = [...commonCode[3]];
            this.gridDataList.paymentTermList = [...commonCode[3]];
            this.setDataList.paymentMethodList = [...commonCode[4]];
            this.gridDataList.paymentMethodList = [...commonCode[4]];
            this.searchDataList.itemGroupList = await this._getItemGroup(this.selectedCompany);
            this.searchDataList.itemGroupList.unshift({CODEKEY: null, CODEDESC: this.$t("all")});
            this.searchDataList.factoryList = [...lstFactory];
            this.gridDataList.factoryList = [...lstFactory];
            this.searchDataList.activeList = [
                    {
                        CODEKEY: null,
                        CODEDESC: this.$t("all"),
                    },
                    {
                        CODEKEY: "Y",
                        CODEDESC: this.$t("yes"),
                    },
                    {
                        CODEKEY: "N",
                        CODEDESC: this.$t("no"),
                    },
            ];
            this.setDataList.activeList = [
                    {
                        CODEKEY: "Y",
                        CODEDESC: this.$t("yes"),
                    },
                    {
                        CODEKEY: "N",
                        CODEDESC: this.$t("no"),
                    },
            ];
            this.$refs.dataGrid.reRender();
        },

        methods: {
            onClick(obj) {
                switch (obj) {
                    case "search":
                        this.$refs.dataGrid.loadData();
                        break;
                    case "add_row":
                        this.$refs.refFreeItem.dataGrid1 = [];
                        this.$refs.refFreeItem.dataGrid2 = [];
                        this.$refs.refFreeItem.dialogIsShow = true;
                        break;
                    case "add_row_copy":
                        const selectedDatas = this.$refs.dataGrid.selectedDatas;
                        for (var i = 0; i < selectedDatas.length; i++) {
                            this.$refs.dataGrid.addRowStruct({
                                ITEM_GROUP: selectedDatas[i].ITEM_GROUP,
                                ITEM_CODE: selectedDatas[i].ITEM_CODE,
                                UOM: selectedDatas[i].UOM,
                                ITEM_NAME: selectedDatas[i].ITEM_NAME,
                                PRIORITY_SEQ: selectedDatas[i].PRIORITY_SEQ,
                                SUPPLIER: selectedDatas[i].SUPPLIER,
                                PO_TYPE: selectedDatas[i].PO_TYPE,
                                PRICE_TYPE: selectedDatas[i].PRICE_TYPE,
                                UNIT_PRICE: selectedDatas[i].UNIT_PRICE,
                                CCY: selectedDatas[i].CCY,
                                ST_EXT_RATE: selectedDatas[i].ST_EXT_RATE,
                                INCOME_PLAN_DAYS: selectedDatas[i].INCOME_PLAN_DAYS,
                                PAYMENT_TERM: selectedDatas[i].PAYMENT_TERM,
                                PAYMENT_METHOD: selectedDatas[i].PAYMENT_METHOD,
                                FROM_DT: selectedDatas[i].FROM_DT,
                                TO_DT: selectedDatas[i].TO_DT,
                                TLG_PR_FACTORY_PK: selectedDatas[i].TLG_PR_FACTORY_PK,
                                ACTIVE_YN: selectedDatas[i].ACTIVE_YN,
                                REMARK: selectedDatas[i].REMARK,
                                TLG_IT_ITEM_PK: selectedDatas[i].TLG_IT_ITEM_PK,
                                TCO_BUSPARTNER_PK: selectedDatas[i].TCO_BUSPARTNER_PK,
                                TLG_SUP_IT_PRICE_PK: null,
                            });
                        }
                        break;
                    case "save":
                        this.$refs.dataGrid.saveData();
                        break;
                    case "delete":
                        this.$refs.dataGrid.deleteRows();
                        break;
                    case "report":
                        alert("Not yet setup report");
                        break;
                }
            },

            onCellDblClick(row) {
                switch(row.column.dataField){
                    case "SUPPLIER":
                        this.$refs.refGridPartner.dialogIsShow = true;
                        break;
                }
            },

            returnSearchPartner(data) {
                this.searchModelVal.txtSupplierPK = data.PK;
                this.searchModelVal.txtSupplierNM = data.PARTNER_ID + " - " + data.PARTNER_NAME;
            },

            returnSetPartner(data) {
                this.setModelVal.txtSupplierPK = data.PK;
                this.setModelVal.txtSupplierNM = data.PARTNER_ID + " - " + data.PARTNER_NAME;
            },

            returnGridPartner(data) {
                this.$refs.dataGrid.setCellSelected("TCO_BUSPARTNER_PK", data.PK);
                this.$refs.dataGrid.setCellSelected("SUPPLIER", data.PARTNER_ID + " - " + data.PARTNER_NAME);
            },

            returnFreeItem(data) {
                for (var i = 0; i < data.length; i++) {
                    this.$refs.dataGrid.addRowStruct({
                        ITEM_GROUP: data[i].ITEMGRP_NAME,
                        ITEM_CODE: data[i].ITEM_CODE,
                        UOM: data[i].UOM,
                        ITEM_NAME: data[i].ITEM_NAME,
                        ACTIVE_YN: "Y",
                        TLG_IT_ITEM_PK: data[i].TLG_IT_ITEM_PK,
                        TLG_PR_FACTORY_PK: this.searchModelVal.lstFactory,
                    });
                }
            },
        },

        computed: {
            user() { return this.$store.getters["auth/user"] },

            headerGrid() {
                return [
                    {
                        dataField: "ITEM_GROUP",
                        caption: this.$t("item_group"),
                        allowEditing: false,
                    },
                    {
                        dataField: "ITEM_CODE",
                        caption: this.$t("item_code"),
                        allowEditing: false,
                    },
                    {
                        dataField: "ITEM_NAME",
                        caption: this.$t("item_name"),
                        allowEditing: false,
                    },
                    {
                        dataField: "UOM",
                        caption: this.$t("uom"),
                        allowEditing: false,
                    },
                    {
                        dataField: "PRIORITY",
                        caption: this.$t("priority_seq"),
                    },
                    {
                        dataField: "SUPPLIER",
                        caption: this.$t("supplier"),
                        allowEditing: false,
                    },
                    {
                        dataField: "PO_TYPE",
                        caption: this.$t("po_type"),
                        lookup: {
                            dataSource: this.gridDataList.poTypeList,
                            valueExpr: "CODE",
                            displayExpr: "NAME",
                        },
                    },
                    {
                        dataField: "PRICE_TYPE",
                        caption: this.$t("price_type"),
                        lookup: {
                            dataSource: this.gridDataList.priceTypeList,
                            valueExpr: "CODE",
                            displayExpr: "NAME",
                        },
                    },
                    {
                        dataField: "UNIT_PRICE",
                        caption: this.$t("unit_price"),
                        formatFloat: 2,
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy"),
                        lookup: {
                            dataSource: this.gridDataList.ccyList,
                            valueExpr: "CODE",
                            displayExpr: "NAME",
                        },
                    },
                    {
                        dataField: "ST_EXT_RATE",
                        caption: this.$t("st_ext_rate"),
                    },
                    {
                        dataField: "INCOME_PLAN_DAYS",
                        caption: this.$t("income_plan_days"),
                    },
                    {
                        dataField: "PAYMENT_TERM",
                        caption: this.$t("payment_term"),
                        lookup: {
                            dataSource: this.gridDataList.paymentTermList,
                            valueExpr: "CODE",
                            displayExpr: "NAME",
                        },
                    },
                    {
                        dataField: "PAYMENT_METHOD",
                        caption: this.$t("payment_method"),
                        lookup: {
                            dataSource: this.gridDataList.paymentMethodList,
                            valueExpr: "CODE",
                            displayExpr: "NAME",
                        },
                    },
                    {
                        dataField: "FROM_DT",
                        caption: this.$t("apply_from_dt"),
                        dataType: "date",
                    },
                    {
                        dataField: "TO_DT",
                        caption: this.$t("apply_to_dt"),
                        dataType: "date",
                    },
                    {
                        dataField: "ACTIVE_YN",
                        caption: this.$t("active"),
                        dataType: "checkbox",
                    },
                    {
                        dataField: "REMARK",
                        caption: this.$t("remark"),
                    },
                    {
                        dataField: "TLG_PR_FACTORY_PK",
                        caption: this.$t("factory"),
                        lookup: {
                            dataSource: this.gridDataList.factoryList,
                            valueExpr: "PK",
                            displayExpr: "TEXT",
                        },
                    },
                ];
            }
        },
    }
</script>