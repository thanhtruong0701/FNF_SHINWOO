<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <v-tabs v-model="tab" left background-color="#6886b9" color="white">
                <v-tab ref="accCdEntry">{{ $t("account_code_entry") }}</v-tab>
                <!--<v-tab ref="accCdInquiry">{{ $t("account_code_inquiry") }}</v-tab>
          <v-tab ref="accCdIfrs" v-show="false">{{ $t("account_code_vas_ifrs") }}</v-tab>-->
                <!--Tab Account Code Entry-->
                <v-tab-item>
                    <template>
                        <v-container fluid class="pa-0">
                            <v-row no-gutters>
                                <v-col cols="4" class="pr-1 pt-2">
                                    <v-row dense justify="start">
                                        <v-col cols="9">
                                            <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                                        </v-col>
                                        <v-col cols="3">
                                            <div class="d-flex justify-end">
                                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onTab1Search()" :disabled="isProcessing" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <v-row dense justify="start" align="start">
                                        <v-col cols="5">
                                            <BaseDatePicker default :label="$t('date')" v-model="date" />
                                        </v-col>
                                        <v-col cols="6">
                                            <BaseInput :label="$t('local_code')" v-model="localCode" />
                                        </v-col>
                                    </v-row>
                                    <v-row dense>
                                        <v-col cols="5">
                                            <BaseInput :label="$t('acc_code')" v-model="accCode" />
                                        </v-col>
                                        <v-col cols="6">
                                            <BaseInput :label="$t('standard_code')" v-model="standard_code" />
                                        </v-col>
                                        <v-col cols="1">
                                        </v-col>
                                    </v-row>
                                    <v-row dense>
                                        <v-col cols="12">
                                            <v-card v-resize="onResize" :disabled="isRendering" outlined class="overflow-y-80vh-container">
                                                <v-card-text class="pa-0">
                                                    <v-treeview dense open-all :open="listTreeAcc" hoverable class="pointer flex-shrink-1 text-caption" :active.sync="active" item-key="PK" item-text="FORM_NM" :items="listTreeAcc" item-children="childMenu" activatable transition return-object @update:active="onSelectAccNode">
                                                        <template v-slot:prepend="{ item, open }">
                                                            <v-icon v-if="item.LEAF === 0">{{
                                                            open ? "mdi-folder-plus" : "mdi-folder-plus"
                                                          }}</v-icon>
                                                            <v-icon v-else>mdi-folder</v-icon>
                                                        </template>
                                                    </v-treeview>
                                                </v-card-text>
                                            </v-card>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <!--Free form Account Code Entry-->
                                <v-col cols="8" class="pl-1 pt-2">
                                    <v-container fluid class="pa-0">
                                        <v-row no-gutters>
                                            <v-col cols="12">
                                                <v-row dense align="center">
                                                    <v-col cols="9">
                                                    </v-col>
                                                    <v-col cols="3" align="right">
                                                        <div class="d-flex justify-end">
                                                            <BaseButton v-show="true" icon_type="new" :btn_text="$t('new')" @onclick="onAddTab1()" :disabled="isProcessing" />
                                                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSaveTab1()" :disabled="isProcessing" />
                                                            <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onExcel()" :disabled="isProcessing" />
                                                            <BaseButton v-show="false" icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteTab1()" :disabled="isProcessing" />
                                                        </div>
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="4">
                                                        <BaseInput v-model="upperAccPK" v-show="false" readonly />
                                                        <BaseInput :label="$t('upper_acc_cd')" v-model="upperAccCode" readonly />
                                                    </v-col>
                                                    <v-col cols="6">
                                                        <BaseInput :label="$t('upper_acc_nm')" v-model="upperAccName" readonly />
                                                    </v-col>
                                                    <v-col cols="2" v-show="false">
                                                        <div class="d-flex justify-end">
                                                            <BaseButton icon_type="popup" :btn_text="$t('popup')" @onclick="openItemTypeAccDialog()" :disabled="isProcessing" />
                                                            <BaseButton icon_type="reset" :btn_text="$t('reset')" @onclick="onResetPacPk()" :disabled="isProcessing" />
                                                        </div>
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="4">
                                                        <BaseInput v-model="mstData.LOCALCODE_PK" v-show="false" readonly />
                                                        <BaseInput :label="$t('local_code')" v-model="mstData.LOCALCODE_CODE" @dblClick="openLocalAccDialog" />
                                                    </v-col>
                                                    <v-col cols="6">
                                                        <BaseInput :label="$t('local_name')" v-model="mstData.LOCALCODE_NAME" @dblClick="openLocalAccDialog" />
                                                    </v-col>
                                                    <v-col cols="2">
                                                        <div class="d-flex justify-end">
                                                            <BaseButton icon_type="popup" :btn_text="$t('popup')" @onclick="openLocalAccDialog()" :disabled="isProcessing" />
                                                            <BaseButton icon_type="reset" :btn_text="$t('reset')" @onclick="onResetLocal()" :disabled="isProcessing" />
                                                        </div>
                                                    </v-col>

                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="4">
                                                        <BaseInput v-model="mstData.STCODE_PK" v-show="false" readonly />
                                                        <BaseInput :label="$t('st_code')" v-model="mstData.STCODE_CODE" @dblClick="openSTAccDialog" />
                                                    </v-col>
                                                    <v-col cols="6">
                                                        <BaseInput :label="$t('st_name')" v-model="mstData.STCODE_NAME" @dblClick="openSTAccDialog" />
                                                    </v-col>
                                                    <v-col cols="2">
                                                        <div class="d-flex justify-end">
                                                            <BaseButton icon_type="popup" :btn_text="$t('popup')" @onclick="openSTAccDialog()" :disabled="isProcessing" />
                                                            <BaseButton icon_type="reset" :btn_text="$t('reset')" @onclick="onResetSt()" :disabled="isProcessing" />
                                                        </div>
                                                    </v-col>

                                                </v-row>
                                                <v-row dense align="center" v-show="true">
                                                    <v-col cols="4">
                                                        <BaseInput v-model="mstData.SUBCODE_PK" v-show="false" readonly />
                                                        <BaseInput :label="$t('sub_code')" v-model="mstData.SUBCODE_CODE" @dblClick="openSubAccDialog" />
                                                    </v-col>
                                                    <v-col cols="6" v-show="true">
                                                        <BaseInput :label="$t('sub_name')" v-model="mstData.SUBCODE_NAME" @dblClick="openSubAccDialog" />
                                                    </v-col>
                                                    <v-col cols="2">
                                                        <div class="d-flex justify-end">
                                                            <BaseButton icon_type="popup" :btn_text="$t('popup')" @onclick="openSubAccDialog()" :disabled="isProcessing" />
                                                            <BaseButton icon_type="reset" :btn_text="$t('reset')" @onclick="onResetSubAcc()" :disabled="isProcessing" />
                                                        </div>
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center" v-show="false">
                                                    <v-col cols="4">
                                                        <BaseInput v-model="mstData.CTRLGRP_PK" v-show="false" readonly />
                                                        <BaseInput :label="$t('sub_code')" v-model="mstData.CTRLGRP_CODE" @dblClick="openControlAccDialog" readonly />
                                                    </v-col>
                                                    <v-col cols="6" v-show="false">
                                                        <BaseInput :label="$t('control_item')" v-model="mstData.CTRLGRP_NAME" @dblClick="openControlAccDialog" readonly />
                                                    </v-col>
                                                    <v-col cols="2" v-show="false">
                                                        <div class="d-flex justify-end">
                                                            <BaseButton icon_type="popup" :btn_text="$t('popup')" @onclick="openControlAccDialog()" :disabled="isProcessing" />
                                                            <BaseButton icon_type="reset" :btn_text="$t('reset')" @onclick="onResetCrtAcc()" :disabled="isProcessing" />
                                                        </div>
                                                    </v-col>

                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="4">
                                                        <BaseInput :label="$t('account_code')" v-model="mstData.AC_CD" />
                                                    </v-col>
                                                    <v-col cols="6">
                                                        <BaseInput :label="$t('account_nm')" v-model="mstData.AC_NM" />
                                                    </v-col>
                                                    <v-col cols="2" v-show="false">
                                                        <div class="d-flex justify-end">
                                                            <BaseButton icon_type="popup" :btn_text="$t('popup')" @onclick="openAccountDialog()" :disabled="isProcessing" />
                                                            <BaseButton icon_type="reset" :btn_text="$t('reset')" @onclick="onResetAcc()" :disabled="isProcessing" />
                                                        </div>
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="10">
                                                        <BaseInput :label="$t('short_acnm')" v-model="mstData.AC_SNM" />
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="10">
                                                        <BaseInput :label="$t('local_acnm')" v-model="mstData.AC_LNM" />
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="10">
                                                        <BaseInput :label="$t('kor_acnm')" v-model="mstData.AC_KNM" />
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center" v-show="false">
                                                    <v-col cols="12" class="pr-10">
                                                        <BaseInput :label="$t('korea_desc')" v-model="mstData.DESCRIPTION2" />
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center" v-show="false">
                                                    <v-col cols="12" class="pr-10">
                                                        <BaseInput :label="$t('desc')" v-model="mstData.DESCRIPTION" />
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center" v-show="false">
                                                    <v-col cols="12" class="pr-10">
                                                        <BaseInput :label="$t('local_desc')" v-model="mstData.DESCRIPTION1" />
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="4">
                                                        <BaseSelect :label="$t('level')" v-model="mstData.AC_LEVEL" :lstData="listLevel" item-value="CODE" item-text="NAME" />
                                                    </v-col>
                                                    <v-col cols="3">
                                                        <BaseSelect :label="$t('currency')" v-model="mstData.CCY" :lstData="listCcy" item-value="CODE" item-text="NAME" />
                                                    </v-col>
                                                    <v-col cols="3">
                                                        <BaseCheckbox :label="$t('active')" v-model="mstData.USE_YN" true-value="Y" false-value="N"></BaseCheckbox>
                                                    </v-col>
                                                </v-row>
                                                <v-row dense align="center">
                                                    <v-col cols="4">
                                                        <BaseSelect :label="$t('bal_type')" v-model="mstData.DRCR_TYPE" :lstData="listBalType" item-value="CODE" item-text="NAME" />
                                                    </v-col>
                                                    <v-col cols="3">
                                                        <BaseSelect :label="$t('rpt_type')" v-model="mstData.CARRY_YN" :lstData="listRptType" item-value="CODE" item-text="NAME" />
                                                    </v-col>
                                                    <v-col cols="3">
                                                        <BaseSelect :label="$t('postsum_actype')" v-model="mstData.LEAF_YN" :lstData="listPostSum" item-value="CODE" item-text="NAME" @change="onSelectSummaryOrPosting" />
                                                    </v-col>
                                                </v-row>

                                            </v-col>
                                        </v-row>
                                        <v-row dense class="pa-2">
                                            <!-- vng-237 -->
                                            <v-col cols="12">
                                                <BaseTabs @changed="tabChanged">
                                                    <BaseTab :name="$t('item_control')" tabname="itemname" tabid="0">
                                                        <v-row dense>
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('customer')" v-model="mstData.CUST_YN" true-value="Y" false-value="N"></BaseCheckbox>
                                                            </v-col>
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('cust_bal')" v-model="mstData.CUST_REMYN" true-value="Y" false-value="N"></BaseCheckbox>
                                                            </v-col>
                                                        </v-row>
                                                        <v-row dense>
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('prof_cost')" v-model="mstData.PL_YN" true-value="Y" false-value="N"></BaseCheckbox>
                                                            </v-col>
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('budget')" v-model="mstData.BUDGET_YN" true-value="Y" false-value="N"></BaseCheckbox>
                                                            </v-col>
                                                        </v-row>
                                                        <v-row dense>
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('budget_ctrl')" v-model="mstData.BGCON_YN" true-value="Y" false-value="N"></BaseCheckbox>
                                                            </v-col>
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('emp_control')" v-model="mstData.EMP_YN" true-value="Y" false-value="N"></BaseCheckbox>
                                                            </v-col>
                                                        </v-row>
                                                        <v-row dense> 
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('bank_ctrl')" v-model="mstData.BANK_YN" true-value="Y" false-value="N"></BaseCheckbox>
                                                            </v-col>
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('off_balsheet_acc')" v-model="mstData.AC_TABLE_IO" true-value="O" false-value="I"></BaseCheckbox>
                                                            </v-col>
                                                        </v-row>
                                                        <v-row dense>
                                                            <v-col cols="6">
                                                                <BaseCheckbox :label="$t('card_ctrl')" v-model="mstData.COMCARD_YN" true-value="Y" false-value="N"></BaseCheckbox>
                                                            </v-col>
                                                        </v-row>
                                                    </BaseTab>
                                                    <BaseTab :name="$t('item_code')" tabname="itemcode" tabid="1">
                                                        <v-row dense>
                                                            <v-col cols="12" class="pa-1">
                                                                <div class="d-flex justify-end">
                                                                    <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled=" isProcessing || disabledItemAcc || this.accPK ==''" @onclick="onClickButton('onAddItemAccount')" />
                                                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing || this.accPK ==''" @onclick="onClickButton('onDeleteItemAccount')" />
                                                                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing || this.accPK ==''" @onclick="onClickButton('onSaveItemAccount')" />
                                                                    <!-- <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing || this.accPK ==''" @onclick="onSearchItem"/> -->
                                                                </div>
                                                            </v-col>
                                                            <v-col cols="12" class="py-0">
                                                                <v-card outlined tile v-resize="onResize">
                                                                    <BaseGridView ref="gridItemAcc" :max_height="this.windowHeight/3" :header="headerGrid" sel_procedure="ac_sel_6015018_abacctitem" upd_procedure="ac_upd_6015018_abacctitem" :filter_paras="[
                                                                        this.accPK
                                                                    ]" :update_paras="[
                                                                        'PK',
                                                                        'TAC_ABACCTCODE_PK',
                                                                        'TAC_ABITEM_PK',
                                                                        'TAC_ABITEM_ALIAS',
                                                                        'TAC_ABITEM_LALIAS',
                                                                        'DRCR_TYPE',
                                                                        'MANDATORY_YN',
                                                                        'REMAINED_YN',
                                                                        'PRINTABLE_YN',
                                                                    ]" :selectionmode="'multiplecellsextended'" @is_process="isProcessing = $event" @cellDblClick="onRowDblClick" @row-updated="cellChanged" />
                                                                </v-card>
                                                            </v-col>
                                                        </v-row>
                                                    </BaseTab>
                                                    <BaseTab :name="$t('item_type')" tabname="itemtype" tabid="2">
                                                        <v-row dense>
                                                            <v-col cols="6">
                                                                <BaseInput :label="$t('itemtype_desc')" v-model="mstData.REMARK" />
                                                            </v-col>
                                                            <v-col cols="2" class="pl-1">
                                                                <BaseDatePicker v-model="mstData.STD_DATE" :label="$t('fr_date')" null></BaseDatePicker>
                                                            </v-col>
                                                            <v-col cols="2" class="pl-1">
                                                                <BaseDatePicker v-model="mstData.END_DATE" :label="$t('to_date')" null></BaseDatePicker>
                                                            </v-col>
                                                        </v-row>
                                                    </BaseTab>
                                                    <BaseTab :name="$t('item_balance')" tabname="itembal" tabid="3">
                                                        <v-row dense>
                                                            <v-col cols="10">
                                                                <BaseInput :label="$t('curr_bal')" v-model="mstData.CURENT_BALANCE" />
                                                            </v-col>
                                                        </v-row>
                                                    </BaseTab>
                                                </BaseTabs>
                                            </v-col>
                                        </v-row>
                                        <!-- vng-237 -->
                                    </v-container>
                                </v-col>
                            </v-row>
                        </v-container>
                    </template>
                </v-tab-item>
                <!--Tab Account Code Inquiry-->
                <v-tab-item v-show="false">
                    <template>
                        <v-container fluid class="pa-0">
                            <v-row no-gutters>
                                <v-col cols="12" class="pt-2">
                                    <v-row dense justify="start">
                                        <v-col cols="3">
                                            <BaseSelect :label="$t('company')" v-model="selectedCompany2" :lstData="companyList" item-value="PK" item-text="TEXT" />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('acc_code')" v-model="accCode2" @dblClick="openAccDialog" />
                                        </v-col>
                                        <v-col cols="3">
                                            <BaseInput :label="$t('acc_name')" v-model="accName2" @dblClick="openAccDialog" />
                                        </v-col>
                                        <v-col cols="2">
                                            <div class="d-flex justify-end">
                                                <BaseButton icon_type="popup" :btn_text="$t('popup')" @onclick="openAccDialog()" :disabled="isProcessing" />
                                                <BaseButton icon_type="reset" :btn_text="$t('reset')" @onclick="onResetACC1()" :disabled="isProcessing" />
                                            </div>
                                        </v-col>
                                        <v-col cols="2">
                                            <div class="d-flex justify-end">
                                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onTab2Search" :disabled="isProcessing" />
                                                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onAddTab2" :disabled="isProcessing" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteTab2" :disabled="isProcessing" />
                                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSaveTab2" :disabled="isProcessing" />
                                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onExcel" :disabled="isProcessing" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <DataGridView ref="gridTab2" :header="[{ dataField: 'UAC_CD', caption: this.$t('upper_acc_cd'),  
                            width: '100'  , 
                            allowEditing: true },
                            { dataField: 'AC_CD',  caption: this.$t('acc_code') , allowEditing: true },
                            { dataField: 'AC_NM',  caption: this.$t('acc_name') , allowEditing: true },
                            { dataField: 'AC_LNM',  caption: this.$t('local_acnm') , allowEditing: true },
                            { dataField: 'AC_KNM',  caption: this.$t('kor_acnm') , allowEditing: true},
                            { dataField: 'DRCR_TYPE',  caption: this.$t('bal_type') , allowEditing: true},
                            { dataField: 'LEAF_YN',  caption: this.$t('postsum_actype') , allowEditing: true},
                            { dataField: 'CARRY_YN',  caption: this.$t('rpt_carry_yn') , allowEditing: true},
                            { dataField: 'AC_LEVEL',  caption: this.$t('level') , allowEditing: true},
                            { dataField: 'CUST_YN',  caption: this.$t('customer') , allowEditing: true},
                            { dataField: 'CUST_REMYN',  caption: this.$t('cust_bal') , allowEditing: true},
                            { dataField: 'PL_YN',  caption: this.$t('prof_cost') , allowEditing: true}		                           ]" sel_procedure="AC_SEL_6015018" upd_procedure="ac_upd_6015018" :struct_obj="['PK', 'UAC_CD','AC_CD', 'AC_NM', 'AC_LNM', 'AC_KNM', 'DRCR_TYPE', 'LEAF_YN', 'CARRY_YN', 'AC_LEVEL', 'CUST_YN', 'CUST_REMYN', 'PL_YN', 'TCO_COMPANY_PK']" select_mode="MultipleHideBox" :update_paras="['PK', 'UAC_CD','AC_CD', 'AC_NM', 'AC_LNM', 'AC_KNM', 'DRCR_TYPE', 'LEAF_YN', 'CARRY_YN', 'AC_LEVEL', 'CUST_YN', 'CUST_REMYN', 'PL_YN', 'TCO_COMPANY_PK']" :paste_cols="['UAC_CD','AC_CD', 'AC_NM', 'AC_LNM', 'AC_KNM', 'DRCR_TYPE', 'LEAF_YN', 'CARRY_YN', 'AC_LEVEL', 'CUST_YN', 'CUST_REMYN', 'PL_YN', 'TCO_COMPANY_PK']" :auto_load="false" :default_value="{TCO_COMPANY_PK:this.selectedCompany2}" :filter_paras="[this.selectedCompany2, this.accCode2]" @onSelectionChanged="selectionGridTab2" @onRowPrepared="onFillBackgroundAccCodeInq" :filterRow="true" />
                                </v-col>
                            </v-row>
                        </v-container>
                    </template>
                </v-tab-item>
                <!--Tab Account Code Vas-IFRS -->
                <v-tab-item v-show="false">
                    <template>
                        <v-container fluid class="pa-0">
                            <v-row no-gutters>
                                <v-col cols="12" class="pt-2">
                                    <v-row dense justify="start">
                                        <v-col cols="4">
                                            <BaseSelect :label="$t('company')" v-model="selectedCompany3" :lstData="companyList" item-value="PK" item-text="TEXT" />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('acc_code')" v-model="accCode3" />
                                        </v-col>
                                        <v-col cols="3">
                                            <BaseInput :label="$t('acc_name')" v-model="accName3" />
                                        </v-col>
                                        <v-col cols="2">
                                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="openAccDialogTab3">
                                                <v-icon>mdi-image-filter-none</v-icon>
                                            </v-btn>
                                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onResetACC2">
                                                <v-icon>mdi-eraser</v-icon>
                                            </v-btn>
                                        </v-col>
                                        <v-col cols="1">
                                            <div class="d-flex justify-end">
                                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onTab3Search" :disabled="isProcessing" />
                                            </div>
                                        </v-col>
                                    </v-row>

                                    <v-row dense>
                                        <v-col cols="12">
                                            <v-card outlined tile v-resize="onResize">
                                                <DxDataGrid column-resizing-mode="widget" key-expr="PK" ref="gridTab3" :allow-column-resizing="true" :column-auto-width="true" :data-source="listGridTab3" :height="limitHeight" :no-data-text="$t('no_data')" :show-borders="true" :show-column-lines="true" :show-row-lines="true" :selection="{ mode: 'single' }" :hover-state-enabled="true" :onRowPrepared="onRowPreparedAccCodeIFRS" @selection-changed="selectionGridTab3">
                                                    <DxColumn :caption="$t('acc_vas_header')">
                                                        <DxColumn :caption="$t('upper_acc_cd')" data-field="UAC_CD" />
                                                        <DxColumn :caption="$t('acc_code')" data-field="AC_CD" />
                                                        <DxColumn :caption="$t('acc_name')" data-field="AC_NM" />
                                                    </DxColumn>

                                                    <DxColumn :caption="$t('acc_ifrs_header')">
                                                        <DxColumn data-field="IFRS_ACCD" :caption="$t('acc_code')"></DxColumn>
                                                        <DxColumn :caption="$t('acc_name')" data-field="IFRS_ACNM" />
                                                    </DxColumn>

                                                    <DxColumn :caption="$t('desc')" data-field="DESCRIPTION"></DxColumn>

                                                    <DxScrolling mode="infinite" />
                                                </DxDataGrid>
                                            </v-card>
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                        </v-container>
                    </template>
                </v-tab-item>
            </v-tabs>
        </v-col>
    </v-row>
    <account-dialog ref="accountDialog" @returnAccountInfo="getUppAccDialog" :sel_pro="storeProcedure"></account-dialog>

    <account-dialog ref="accountDialog2" @returnAccountInfo="getAccCodeItem" :sel_pro="storeProcedure"></account-dialog>

    <sub-account-dialog ref="accountDialog3" @returnAccountInfo="getSubAcc" :sel_pro="storeProcedure"></sub-account-dialog>

    <account-dialog ref="accountDialog4" @returnAccountInfo="getCrtAccCode" :sel_pro="storeProcedure"></account-dialog>

    <account-dialog ref="accountDialog5" @returnAccountInfo="getAccountCode" :sel_pro="storeProcedure"></account-dialog>
    <account-dialog ref="accountDialog6" @returnAccountInfo="getSTAccountCode" :sel_pro="storeProcedure"></account-dialog>

    <itemaccount-dialog ref="dlgItemAcc" @returnItemAccountInfo="onSelectItemAccount"></itemaccount-dialog>

    <delete-dialog ref="deleteDialog1" :deleteProps="deleteProps1" @returnDeletedItem="removeDeletedItem1"></delete-dialog>
    <delete-dialog ref="deleteAccCodeInq" :deleteProps="deletePropsTab2" @returnDeletedItem="removeAccCodeInq"></delete-dialog>
    <delete-dialog ref="deleteDialog3" :deleteProps="deleteProps3" @returnDeletedItem="removeDeletedItem3"></delete-dialog>
    <!-- <date-picker :label="$t('fromdate')" @returnValue="mstData.END_DATE = $event" v-if="false"></date-picker> -->
    <v-text-field v-model="mstData.TCO_COMPANY_PK" v-show="false"></v-text-field>
</v-container>
</template>

<script>
import listToTree from "list-to-tree-lite";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog.vue";
import AccountDialog from "@/components/dialog/AccountGetSPDialog.vue";
import SubAccountDialog from "@/components/dialog/SubAccountDialog.vue";
import ItemAccountDialog from "@/components/dialog/ItemAccountDialog.vue";
import DatePicker from "@/components/control/DatePicker.vue";
import DataGridView from '@/components/control/DataGridView.vue';
import set from 'date-fns/set/index.js';
export default {
    layout: "default",
    middleware: "user",

    components: {
        CellGridCheckbox,
        "account-dialog": AccountDialog,
        "sub-account-dialog": SubAccountDialog,
        "delete-dialog": DeleteDialog,
        "itemaccount-dialog": ItemAccountDialog,
        "date-picker": DatePicker,
        DataGridView
    },
    data: () => ({
        //account dialog
        accountDialog: false,
        itemAccountDialog: false,

        // searched fields
        date: "",
        menu: false,
        selectedCompany: "",
        accCode: "",
        listTreeAcc: [],
        selectedAccNode: [],
        active: [],

        //data source
        companyList: [],
        listLevel: [],
        listCcy: [],
        listDrCrItemAcc: [],

        listBalType: [{
                CODE: "D",
                NAME: "Debit"
            },
            {
                CODE: "C",
                NAME: "Credit"
            }
        ],
        listPostSum: [{
                CODE: "Y",
                NAME: "Posting"
            },
            {
                CODE: "N",
                NAME: "Summary"
            }
        ],
        listRptType: [{
                CODE: "Y",
                NAME: "Balance Sheet"
            },
            {
                CODE: "N",
                NAME: "Profit & Loss"
            }
        ],

        //data source grids
        listItemAcc: [],
        listGridTab2: [],
        listGridTab3: [],

        //selected tab Parent
        tab: "",
        //select tab Sub
        tabSub: "",

        //render treeview
        isRendering: false,
        //Processing button
        isProcessing: false,
        //Selection mode
        selectionMode: "single",

        //Models
        accPK: "",
        accountCodeDtl: [],
        upperAccCode: "",
        upperAccName: "",
        upperAccPK: "",

        //Tab Item Account selected PK
        selItemAccPK: "",
        selectedItemAccRowIdx: "",

        //selected row tab Item Account
        selectedItemAcc: [],
        selectedItemAccKeys: [],
        disabledItemAcc: false,

        //selected account code entry tab 1
        selectedAccCodeEntry: [],

        // tab 2 Account Code Inquiry
        defaultParas: null,
        selectedCompany2: "",
        accCode2: "",
        accName2: "",
        selectedAccCodeInqKeys: [],
        cbo_ReportExcel: [],

        // tab 3
        selectedCompany3: "",
        accCode3: "",
        accName3: "",

        // tab Item Type from date and to date
        menu1: false,
        dt_from: "",
        menu2: false,
        dt_to: "",

        //Delete Dialog
        deleteProps1: [],
        deletePropsTab2: [],
        deleteProps3: [],
        selectedAcCDTab1: [],

        mstData: {
            PK: "",
            PAC_PK: "",
            AC_LEVEL: "",
            PAC_CODE: "",
            PAC_NAME: "",
            AC_CD: "",
            AC_NM: "",
            AC_SNM: "",
            AC_LNM: "",
            AC_KNM: "",
            CARRY_YN: "",
            DRCR_TYPE: "",
            LEAF_YN: "",
            USE_YN: "",
            DESCRIPTION: "",
            DESCRIPTION1: "",
            DESCRIPTION2: "",
            CCY: "",
            TCO_COMPANY_PK: "",
            STCODE_PK: "",
            STCODE_CODE: "",
            STCODE_NAME: "",
            SUBCODE_PK: "",
            SUBCODE_CODE: "",
            SUBCODE_NAME: "",
            LOCALCODE_PK: "",
            LOCALCODE_CODE: "",
            LOCALCODE_NAME: "",
            CTRLGRP_PK: "",
            CTRLGRP_CODE: "",
            CTRLGRP_NAME: "",
            //item control
            CUST_YN: "N",
            CUST_REMYN: "N",
            PL_YN: "N",
            BUDGET_YN: "N",
            BGCON_YN: "N",
            EMP_YN: "N",
            BANK_YN: "N",
            AC_TABLE_IO: "I",
            COMCARD_YN: "N",
            //item type
            REMARK: "",
            STD_DATE: "",
            END_DATE: "",
            //balance
            CURENT_BALANCE: "",
        },
        bookCcy: "VND",
        localCode: "",
        standard_code: "",
        storeProcedure: "",
        actionPopup: "",
        itemClickData: [],
        headerGrid: [],

    }),

    created() {
        this.getCompanyList();
        this.initPara();
        this.mstData._rowstatus = "i";
        this.getListLevel();
        this.getListCcy();
        this.getListDrCrItemAcc();
        this.getBookCcy();

    },

    computed: {
        getUser: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 220;
        }
    },

    mounted() {
        const user = this.getUser;
        this.selectedCompany = user.TCO_COMPANY_PK;
        this.mstData.TCO_COMPANY_PK = user.TCO_COMPANY_PK;
        this.selectedCompany3 = user.TCO_COMPANY_PK;
        this.mstData.USE_YN = 'Y';
        //this.onTab1Search();
    },

    methods: {

        selectionGridTab3() {
            //let i = 1;
        },

        addNewAccCdInq() {

        },
        async onExcel() {
            const cbo_ReportExcel = await this._getCommonCode('ACRPT01', this.selectedCompany);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            console.log(this.selectedCompany);
            console.log(company_info);
            var report_info = cbo_ReportExcel.find(x => x.CODE == "6015018");
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }

            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selectedCompany,
                P_ACC_CODE: this.accCode2,
                P_ACC_NAME: this.accName2
            }];
            var file_nm = 'RPT' + "_" + report_info.CODE + "_" + this.getUser.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {

                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
        //***************************************Tab Account Code VAS-IFRS********************************************* */
        onResetSearchTab3() {
            this.accCode3 = "";
            this.accName3 = "";
        },

        getSubAcc(item) {
            this.mstData.SUBCODE_PK = item.PK;
            this.mstData.SUBCODE_CODE = item.AC_CD;
            this.mstData.SUBCODE_NAME = item.AC_NM;
        },

        getCrtAccCode(item) {
            this.mstData.CTRLGRP_PK = item.PK;
            this.mstData.CTRLGRP_CODE = item.AC_CD;
            this.mstData.CTRLGRP_NAME = item.AC_NM;
        },

        getAccountCode(item) {
            this.mstData.AC_CD = item.AC_CD;
            this.mstData.AC_NM = item.AC_NM;
        },
        getSTAccountCode(item) {
            this.mstData.STCODE_PK = item.PK;
            this.mstData.STCODE_CODE = item.AC_CD;
            this.mstData.STCODE_NAME = item.AC_NM;

            this.mstData.AC_CD  = item.AC_CD;
            this.mstData.AC_NM  = item.AC_NM;
            this.mstData.AC_SNM = item.AC_SNM;
            this.mstData.AC_LNM = item.AC_LNM;
            this.mstData.AC_KNM = item.AC_KNM;
        },
        onRowPreparedAccCodeIFRS(e) {
            if (e.rowType == "data") {
                if (e.data.AC_LEVEL === "1") {
                    e.rowElement.style.backgroundColor = "#E9967A";
                } else if (e.data.LEAF_YN === "N") {
                    e.rowElement.style.backgroundColor = "#00FF87";
                }
            }
        },

        onTab3Search() {
            this.getAccCodeInq();
        },

        removeDeletedItem3() {
            //let i = 1;
        },

        async getAccCodeInq() {
            let pa = [];

            let p_com_pk = this.selectedCompany3 ? this.selectedCompany3 : "";

            let p_accd = this.accCode3 ? this.accCode3.trim() : "";

            pa = [p_com_pk, p_accd];

            const dso = {
                type: "grid",
                selpro: "ac_sel_6015010_accifrs_inqui",
                para: pa //type array[]
            };
            this.listGridTab3 = await this._dsoCall(dso, "select", false);
        },

        //***************************************Tab Account Code Inquiry******************************/

        getAccCodeItem(item) {
            this.mstData.LOCALCODE_PK = item.PK;
            this.mstData.LOCALCODE_CODE = item.AC_CD;
            this.mstData.LOCALCODE_NAME = item.AC_NM;
        },

        selectionGridTab2({
            selectedRowsData
        }) {
            this.selectedAccCodeInqKeys = selectedRowsData.map(x => x.PK);
        },

        checkUpdGridTab2(data) {
            if (!data.cancel) {
                if (data.data._rowstatus !== "i") {
                    data.data._rowstatus = "u";
                }
            }
        },

        removeAccCodeInq(deletedItemPK, arrayName) {
            this.onSaveTab2();
        },

        onDeleteTab2() {
            this.$refs.gridTab2.deleteRows()
        },

        onAddTab2() {
            this.$refs.gridTab2.addRowStruct({
                PK: "",
                UAC_CD: "",
                AC_CD: '',
                AC_NM: "",
                AC_LNM: "",
                AC_KNM: "",
                DRCR_TYPE: "",
                LEAF_YN: "",
                CARRY_YN: "",
                AC_LEVEL: "",
                CUST_YN: "",
                CUST_REMYN: "",
                PL_YN: "",
                PL_TYPE: "",
                BUDGET_YN: "",
                BUDGET_TYPE: "",
                BGCON_YN: "",
                TCO_COMPANY_PK: this.selectedCompany2
            }, 1);
        },

        onSaveTab2() {
            this.$refs.gridTab2.saveData()
        },
        onFillBackgroundAccCodeInq(e) {
            if (e.rowType == "data") {
                if (e.data.AC_LEVEL === "1") {
                    e.rowElement.style.backgroundColor = "#E9967A";
                } else if (e.data.LEAF_YN === "N") {
                    e.rowElement.style.backgroundColor = "#00FF87";
                }
            }
        },
        onTab2Search() {
            this.$refs.gridTab2.loadData();
        },
        async getListAccCodeInq(paramsData) {
            const dso = {
                type: "grid",
                selpro: "AC_SEL_6015016_ACC_INQUIRY",
                para: paramsData
            };
            this.listGridTab2 = await this._dsoCall(dso, "select", false);

            this.$refs.gridTab2.instance.clearSelection();
        },
        //****************************************Tab Account Code Entry *****************************
        partListToTree(dataList) {
            let v_treeView = [];

            for (var i = 0; i < 1; i++) {
                let v_Item = dataList[i];
                let v_Node = {
                    PK: v_Item.PK,
                    FORM_NM: v_Item.FORM_NM,
                    P_PK: v_Item.P_PK,
                    LVL: v_Item.LVL,
                    childMenu: []
                };
                v_treeView.push(v_Node);
            }
            for (var i = 1; i < dataList.length; i++) {
                let v_Pac_PK = dataList[i].P_PK;
                let v_PK = dataList[i].PK;

                let v_Parent = v_treeView.find(x => x.PK === v_Pac_PK);

                if (v_Parent) {
                    v_Parent.childMenu.push({
                        PK: v_PK,
                        FORM_NM: dataList[i].FORM_NM,
                        P_PK: v_Pac_PK,
                        LVL: dataList[i].LVL,
                        childMenu: []
                    });
                }
            }
            return v_treeView;
        },
        //set disabled cho not Add trong Item Account
        onSelectSummaryOrPosting() {
            if (this.mstData.LEAF_YN === "Y") this.disabledItemAcc = false;
            else this.disabledItemAcc = true;
        },
        //selectionChanged grid Item Account
        selectionItemAcc({
            selectedRowsData
        }) {
            this.selectedItemAccKeys = selectedRowsData.map(x => x.PK);
        },
        /*************on Process Confirm*******************/
        onClickButton(action) {
            switch (action) {
                case 'onAddItemAccount':
                    this.actionPopup = 'ADDS_NEW';
                    this.$refs.dlgItemAcc.dialogIsShow = true;
                    break;
                case 'onSaveItemAccount':
                    this.$refs.gridItemAcc.saveData();
                    break;
                case 'onDeleteItemAccount':
                    this.$refs.gridItemAcc.deleteRows();
                    break;
            }
        },
        async cellChanged(args, rowData) {
            let data = {
                ...rowData
            };
            let col = args.datafield; //header data
            let row = args.rowindex; //data
            console.log(data);
        },
        async onRowDblClick(row) {
            console.log('row');
            console.log(row);
            this.actionPopup = '';
            this.itemClickData = row;
            this.$refs.dlgItemAcc.dialogIsShow = true;
        },
        onSelectItemAccount(item) {
            if (this.actionPopup == "ADDS_NEW") {
                for (let i = 0; i < item.length; i++) {
                    this.$refs.gridItemAcc.onAdd({
                        PK: "",
                        TAC_ABACCTCODE_PK: this.accPK,
                        TAC_ABITEM_PK: item[i].PK,
                        ITEM_NM: item[i].ITEM_NM,
                        ITEM_LNM: item[i].ITEM_LNM,
                        TAC_ABITEM_ALIAS: item[i].ITEM_NM,
                        TAC_ABITEM_LALIAS: item[i].ITEM_LNM,
                        DRCR_TYPE: "A",
                        MANDATORY_YN: "N",
                        REMAINED_YN: "N",
                        PRINTABLE_YN: "Y"
                    });
                }
            } else {
                let l_rowindex = this.itemClickData.rowindex;
                this.$refs.gridItemAcc.onSet("TAC_ABITEM_PK", item[0].PK, true, l_rowindex);
                this.$refs.gridItemAcc.onSet("ITEM_NM", item[0].ITEM_NM, true, l_rowindex);
                this.$refs.gridItemAcc.onSet("ITEM_LNM", item[0].ITEM_LNM, true, l_rowindex);
                this.$refs.gridItemAcc.onSet("TAC_ABITEM_ALIAS", item[0].ITEM_NM, true, l_rowindex);
                this.$refs.gridItemAcc.onSet("TAC_ABITEM_LALIAS", item[0].ITEM_LNM, true, l_rowindex);
            }
        },

        onSelectAccNode() {
            //this.listItemAcc = [];
            //console.log(this.active[0]);
            if (!this.active.length) {
                this.selectedAccNode = [];
                this.mstData.PK = "";
            } else {
                this.selectedAccNode = {
                    ...this.active[0]
                };
                this.mstData.PK = this.selectedAccNode.PK;
                this.accPK = this.selectedAccNode.PK;
                this.getAccountCodeByPK();
            }
        },

        //Get thong tin tu AccountDialog
        getUppAccDialog(item) {
            if (item) {
                this.upperAccCode = item.AC_CD;
                this.upperAccName = item.AC_NM;
                this.upperAccPK = item.PK;
                //this.selectedLevel = item.AC_LEVEL
                this.selPostSum = "N";
                this.selBalType = item.DRCR_TYPE ? item.DRCR_TYPE : "";
                this.selRptType = item.CARRY_YN ? item.CARRY_YN : "";
                this.mstData.CUST_YN = item.CUST_YN;
                this.mstData.CUST_REMYN = item.CUST_REMYN;
                this.mstData.PL_YN = item.PL_YN;
            }
        },
        openAccDialogTab3() {},
        openAccDialog() {},
        //Mo accountDialog
        openItemTypeAccDialog() {
            this.storeProcedure = "AC_SEL_ACCT_SUM_PARENT";
            this.$refs.accountDialog.dialogIsShow = true;
        },

        //Mo accountDialog
        openLocalAccDialog() {
            this.storeProcedure = "AC_SEL_ACCT_POPUP_6015018_1";
            this.$refs.accountDialog2.dialogIsShow = true;
        },

        openSubAccDialog() {
            this.storeProcedure = "AC_SEL_ACCT_POPUP_6015018_2";
            this.$refs.accountDialog3.dialogIsShow = true;
        },

        openControlAccDialog() {
            this.storeProcedure = "ac_sel_acct_popup_6015018_3";
            this.$refs.accountDialog4.dialogIsShow = true;
        },

        openAccountDialog() {
            this.storeProcedure = "ac_sel_acct_popup";
            this.$refs.accountDialog5.dialogIsShow = true;
        },
        openSTAccDialog() {
            this.storeProcedure = "AC_SEL_ACCT_POPUP_6015018";
            this.$refs.accountDialog6.dialogIsShow = true;
        },
        onEditAccCD() {
        },

        onDeleteTab1() {
            //alert('1')
            this.$refs.deleteDialog1.dialogIsShow = true;

            //this.deleteProps1 = []
            this.deleteProps1 = {
                proc: "ac_upd_6015018_1",
                para: [
                "d",
                this.mstData.PK,
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                ''
                ],
                arrayName: "ok"
            };
        },

        removeDeletedItem1(deletedItemPK, arrayName) {
            if (deletedItemPK > 0) {
                this.fillDataAccDetails([]);
                this.getTreeViewList();
            }
        },

        // add new free from Account Code Entry
        onAddTab1() {
            this.actionType = "i";
            //this.clearInput();
            const v_Obj = this.mstData;
            console.log(v_Obj);
            const v_LeafYN = v_Obj.LEAF_YN ? v_Obj.LEAF_YN.trim() : "";
            if (v_LeafYN === "N") {
                let newRow = {
                    PK: Date.now(),
                    AC_LEVEL: (parseFloat(v_Obj.AC_LEVEL) + 1).toString(),
                    PAC_PK: v_Obj.PK,
                    PAC_CODE: v_Obj.AC_CD,
                    PAC_NAME: v_Obj.AC_NM,
                    AC_CD: "",
                    AC_NM: "",
                    AC_SNM: "",
                    AC_LNM: "",
                    AC_KNM: "",
                    LEAF_YN: "Y",
                    CUST_YN: "N",
                    CUST_REMYN: "N",
                    PL_YN: "N",
                    BUDGET_YN: "N",
                    BGCON_YN: "N",
                    EMP_YN: "N",
                    BANK_YN: "N",
                    AC_TABLE_IO: "I",
                    COMCARD_YN: "N",
                    //item control
                    // CUST_YN: v_Obj.CUST_YN,
                    // CUST_REMYN: v_Obj.CUST_REMYN,
                    // PL_YN: v_Obj.PL_YN,
                    // BUDGET_YN: v_Obj.BUDGET_YN,
                    // BGCON_YN: v_Obj.BGCON_YN,
                    // EMP_YN: v_Obj.EMP_YN,
                    // BANK_YN: v_Obj.BANK_YN,
                    // AC_TABLE_IO: v_Obj.AC_TABLE_IO,
                    // COMCARD_YN: v_Obj.COMCARD_YN,
                    //item type
                    // REMARK: v_Obj.REMARK,
                    // STD_DATE: v_Obj.STD_DATE,
                    // END_DATE: v_Obj.END_DATE,
                    //balance
                    // CURENT_BALANCE: v_Obj.CURENT_BALANCE,
                    USE_YN: "Y",
                    TCO_COMPANY_PK: this.selectedCompany,
                    CCY: this.bookCcy,
                    CARRY_YN: v_Obj.CARRY_YN,
                    DRCR_TYPE: v_Obj.DRCR_TYPE,
                    DESCRIPTION: "",
                    DESCRIPTION1: "",
                    DESCRIPTION2: "",
                    TCO_COMPANY_PK: "",
                    STCODE_PK: "",
                    STCODE_CODE: "",
                    SUBCODE_PK: "",
                    SUBCODE_CODE: "",
                    SUBCODE_NAME: "",
                    LOCALCODE_PK: "",
                    LOCALCODE_CODE: "",
                    LOCALCODE_NAME: "",
                    CTRLGRP_PK: "",
                    CTRLGRP_CODE: "",
                    CTRLGRP_NAME: "",
                    _rowstatus: "i"
                };
                this.selectedAccCodeEntry = newRow;
                this.mstData = {
                    ...newRow
                };
                this.fillDataAccDetails(this.mstData);
            } else {
                this.showNotification("danger", this.$t("addchild_postingacc"));
            }
        },

        onTab1Search() {
            this.getTreeViewList();
        },

        clearInput() {
            console.log(this.mstData);
            this.mstData._rowstatus = "i";
            this.mstData.PK = "";
            //this.mstData.PAC_PK = ""; 
            this.mstData.AC_LEVEL = (parseFloat(this.mstData.AC_LEVEL) + 1).toString();
            this.mstData.PAC_CODE = this.mstData.PAC_CODE;
            this.mstData.PAC_NAME = this.mstData.PAC_NAME;
            this.mstData.AC_CD = "";
            this.mstData.AC_NM = "";
            this.mstData.AC_SNM = "";
            this.mstData.AC_LNM = "";
            this.mstData.AC_KNM = "";
            this.mstData.CARRY_YN = this.mstData.CARRY_YN; 
            this.mstData.DRCR_TYPE = this.mstData.DRCR_TYPE;
            this.mstData.LEAF_YN = "Y";
            //this.mstData.USE_YN = ""; 
            this.mstData.DESCRIPTION = "";
            this.mstData.DESCRIPTION1 = "";
            this.mstData.DESCRIPTION2 = "";
            //this.mstData.CCY = ""; 
            this.mstData.END_DATE = "";
            //this.mstData.TCO_COMPANY_PK = "";
            //this.mstData.STCODE_PK = ""; 
            //this.mstData.STCODE_CODE = ""; 
            //this.mstData.STCODE_NAME = ""; 
            //this.mstData.SUBCODE_PK = ""; 
            //this.mstData.SUBCODE_CODE = ""; 
            //this.mstData.SUBCODE_NAME = ""; 
            //this.mstData.LOCALCODE_PK = ""; 
            //this.mstData.LOCALCODE_CODE = ""; 
            //this.mstData.LOCALCODE_NAME = "";
            //this.mstData.CTRLGRP_PK = ""; 
            //this.mstData.CTRLGRP_CODE = ""; 
            //this.mstData.CTRLGRP_NAME =""
        },

        fillDataAccDetails(data) {
            if (data) {
                const _rec = data;
                this.upperAccCode = _rec.PAC_CODE ? _rec.PAC_CODE : "";
                this.upperAccName = _rec.PAC_NAME ? _rec.PAC_NAME : "";
                this.upperAccPK = _rec.PAC_PK;
                this.mstData.USE_YN = _rec.USE_YN;

                this.mstData.AC_CD = _rec.AC_CD ? _rec.AC_CD : "";
                //this.txt_ACCD1 = _rec.AC_CD1 ? _rec.AC_CD1 : "";
                //this.txt_ACCD2 = _rec.AC_CD2 ? _rec.AC_CD2 : "";
                //this.txt_ACCD3 = _rec.AC_CD3 ? _rec.AC_CD3 : "";
                //this.txt_ACCD4 = _rec.AC_CD4 ? _rec.AC_CD4 : "";
                //this.txt_ACCD5 = _rec.AC_CD5 ? _rec.AC_CD5 : "";
                //this.txt_ACCD6 = _rec.AC_CD6 ? _rec.AC_CD6 : "";
                //this.txt_ACCD7 = _rec.AC_CD7 ? _rec.AC_CD7 : "";
                //this.txt_ACCD8 = _rec.AC_CD8 ? _rec.AC_CD8 : "";
                //this.txt_ACCD9 = _rec.AC_CD9 ? _rec.AC_CD9 : "";
                //this.txt_ACCD10 = _rec.AC_CD10 ? _rec.AC_CD10 : "";
                //this.mstData.AC_LEVEL = _rec.AC_LEVEL ? _rec.AC_LEVEL : "";
                //this.mstData.AC_NM = _rec.AC_NM ? _rec.AC_NM : "";
                //this.mstData.AC_SNM = _rec.AC_SNM ? _rec.AC_SNM : "";
                //this.mstData.CCY = _rec.CCY ? _rec.CCY : "";
                //this.mstData.AC_LNM = _rec.AC_LNM ? _rec.AC_LNM : "";
                //this.mstData.AC_KNM = _rec.AC_KNM ? _rec.AC_KNM : "";
                //this.mstData.DESCRIPTION = _rec.DESCRIPTION ? _rec.DESCRIPTION : "";
                //this.mstData.DRCR_TYPE = _rec.DRCR_TYPE ? _rec.DRCR_TYPE : "";
                //this.mstData.LEAF_YN = _rec.LEAF_YN ? _rec.LEAF_YN : "";
                //this.selPLType = _rec.PL_TYPE ? _rec.PL_TYPE : "";
                //this.selBudgetType = _rec.BUDGET_TYPE ? _rec.BUDGET_TYPE : "";
                //this.selAcType = _rec.AC_TYPE ? _rec.AC_TYPE : "";
                //this.selAcGrp = _rec.AC_GRP ? _rec.AC_GRP : "";

                if (this.mstData.LEAF_YN === "Y") this.disabledItemAcc = false;
                else this.disabledItemAcc = true;

                this.mstData.CARRY_YN = _rec.CARRY_YN ? _rec.CARRY_YN : "";
                this.mstData.DESCRIPTION1 = _rec.DESCRIPTION1 ? _rec.DESCRIPTION1 : ""; 
                this.mstData.DESCRIPTION2 = _rec.DESCRIPTION2 ? _rec.DESCRIPTION2 : "";
                this.mstData.DESCRIPTION3 = _rec.DESCRIPTION3 ? _rec.DESCRIPTION3 : "";

                this.mstData.CUST_YN = _rec.CUST_YN; 
                this.mstData.CUST_REMYN = _rec.CUST_REMYN; 
                this.mstData.PL_YN = _rec.PL_YN; 
                this.mstData.BUDGET_YN = _rec.BUDGET_YN; 
                this.mstData.BGCON_YN = _rec.BGCON_YN; 
                this.mstData.EMP_YN = _rec.EMP_YN; 
                this.mstData.BANK_YN = _rec.BANK_YN; 
                this.mstData.AC_TABLE_IO = _rec.AC_TABLE_IO; 
                this.mstData.COMCARD_YN = _rec.COMCARD_YN; 
                this.mstData.AC_TABLE_IO = _rec.AC_TABLE_IO; 
                this.mstData.COMCARD_YN = _rec.COMCARD_YN;
                this.mstData.CURENT_BALANCE = _rec.CURENT_BALANCE;
                this.mstData.REMARK = _rec.REMARK ? _rec.REMARK : "";

                let _std_date = _rec.STD_DATE ? _rec.STD_DATE : "";

                if (_std_date.trim() != "") {
                    let a =
                        _std_date.substr(0, 4) +
                        "-" +
                        _std_date.substr(4, 2) +
                        "-" +
                        _std_date.substr(6, 2);

                this.mstData.STD_DATE = a;
                } else {
                    this.mstData.STD_DATE = "";
                }

                let _end_date = _rec.END_DATE ? _rec.END_DATE : "";

                if (_end_date.trim() != "") {
                    let a =
                        _end_date.substr(0, 4) +
                        "-" +
                        _end_date.substr(4, 2) +
                        "-" +
                        _end_date.substr(6, 2);
                    this.mstData.END_DATE = a;
                } else {
                    this.mstData.END_DATE = "";
                }
            } else {
                this.upperAccCode = "";
                this.upperAccName = "";
                this.upperAccPK = "";
                this.mstData.USE_YN = 'Y';
                this.mstData.AC_CD = "";
                this.mstData.AC_NM = "";
                this.mstData.AC_SNM = "";
                this.mstData.CCY = "";
                this.mstData.AC_LNM = "";
                this.mstData.AC_KNM = "";
                this.mstData.DESCRIPTION = "";
                this.mstData.DRCR_TYPE = "";
                this.mstData.LEAF_YN = "";
                this.mstData.CARRY_YN = "";
                this.mstData.DESCRIPTION1 = "";
                this.mstData.DESCRIPTION2 = "";
                
                this.mstData.CUST_YN     = "N";
                this.mstData.CUST_REMYN  = "N";
                this.mstData.PL_YN       = "N";
                this.mstData.BUDGET_YN   = "N";
                this.mstData.BGCON_YN    = "N";
                this.mstData.EMP_YN      = "N";
                this.mstData.BANK_YN     = "N";
                this.mstData.AC_TABLE_IO = "O";
                this.mstData.COMCARD_YN  = "N";

                
                this.mstData.CURENT_BALANCE = "0";
                this.mstData.REMARK = "";
                this.mstData.STD_DATE = "";
                this.mstData.END_DATE = "";
                this.mstData.AC_LEVEL = "";
            }
        },
        //Save data
        async onSaveTab1() {
            this.mstData.TCO_COMPANY_PK = this.selectedCompany;
            if (this.mstData._rowstatus !== "i" && this.mstData._rowstatus !== "d") {
                this.mstData._rowstatus = "u";
            }
            const dso = {
                type: "control",
                selpro: "AC_SEL_6015018_1",
                updpro: "AC_UPD_6015018_1",
                para: [this.mstData.PK],
                elname: this.mstPara,
                data: this.mstData
            };
            let result = await this._dsoCall(dso, "update", true);
            //console.log(result);
            if (result) {
                const errNo = result.ERRCODE ? result.ERRCODE : "";
                if (errNo !== "") {
                    this.showNotification(
                        "danger",
                        this.$t(errNo, "COMMON"),
                        ""
                    );
                } else {
                    this.mstData = {
                        ...result
                    };
                }
            }
        },

        //**************************************************/

        async getTreeViewList() {
            try {
                this.isRendering = true;
                let p_ac_cd = this.accCode ? this.accCode : "";
                let p_standard_cd = this.standard_code ? this.standard_code : "";
                let p_local_cd = this.localCode ? this.localCode : "";
                let pa = [this.selectedCompany, this.date.split("-").join(""), p_local_cd, p_standard_cd, p_ac_cd];

                let {
                    data,
                    success,
                    message
                } = await this.$axios.$post("dso/callproc", {
                    proc: "AC_SEL_ACC_TREE_6015018",
                    para: pa
                });
                if (data) {
                    //console.log(data)
                    const dataList = data;
                    let v_Root = dataList.findIndex(x => x.P_PK === 0);
                    if (v_Root > -1) {
                        const filteredMenu = listToTree(dataList, {
                            idKey: "PK",
                            parentKey: "P_PK",
                            childrenKey: "childMenu"
                        });
                        //console.log(filteredMenu)
                        this.listTreeAcc = [...filteredMenu];
                    } else {
                        const treeViewJson = this.partListToTree(dataList);

                        this.listTreeAcc = [...treeViewJson];
                    }
                }
            } catch (e) {
                this.showNotification(
                    "danger",
                    this.$t("error_occurs", "common"),
                    e.message
                );
            } finally {
                this.isRendering = false;
            }
        },

        async getListLevel() {
            const v_User = this.getUser;
            const result = await this._getCommonCode('EACAB052', v_User.TCO_COMPANY_PK)
            if (result) {
                this.listLevel = result;
            } else {
                this.listLevel = [];
            }
        },

        async getListDrCrItemAcc() {
            const v_User = this.getUser;
            const result = await this._getCommonCode('ACAB0030', v_User.TCO_COMPANY_PK)
            if (result) {
                this.listDrCrItemAcc = result;
            } else {
                this.listDrCrItemAcc = [];
            }
        },

        async getListCcy() {
            const v_User = this.getUser;
            const result = await this._getCommonCode('ACAB0110', v_User.TCO_COMPANY_PK)
            if (result) {
                this.listCcy = [];
                let _empty = {
                    CODE: "%",
                    NAME: "ALL"
                };
                this.listCcy.push(_empty);

                for (var i = 0; i < result.length; i++) {
                    let a = {
                        CODE: result[i].CODE,
                        NAME: result[i].NAME
                    };
                    this.listCcy.push(a);
                }
            } else {
                this.listCcy = [];
            }
        },

        async getCompanyList() {
            const v_User = this.getUser;
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [v_User.PK]
            };
            const result = await this._dsoCall(dso, "select", false);

            if (result) {
                this.companyList = result;
                this.selectedCompany = this.companyList[0].PK;
            } else {
                this.companyList = [];
                this.selectedCompany = "";
            }
            await this.createHeader();
        },

        async getBookCcy() {
            const v_User = this.getUser;
            const dso = {
                type: "list",
                selpro: "sys_sel_common_code",
                para: [v_User.TCO_COMPANY_PK, "ACBG0040"]
            };
            const result = await this._dsoCall(dso, "select", false);
            const v_Item = result.find(x => x.DEF_YN === "Y");
            this.bookCcy = v_Item ? v_Item.CODE : "";
        },

        async getAccountCodeByPK() {
            const dso = {
                type: "list",
                selpro: "ac_sel_6015018_1",
                para: [this.mstData.PK]
            };
            let result = await this._dsoCall(dso, "select", false);
            //console.log(result);
            if (result) {
                this.mstData = {
                    ...result[0]
                };
                await this.$refs.gridItemAcc.loadData();
                this.fillDataAccDetails(this.mstData);

                console.log(this.mstData);
            } else {
                this.mstData = [];
                this.fillDataAccDetails([]);
            }
        },
        initPara() {
            this.mstPara = [
                '_rowstatus',
                'PK',
                'PAC_PK',
                'AC_LEVEL',
                'AC_CD',
                'AC_NM',
                'AC_SNM',
                'AC_LNM',
                'AC_KNM',
                'CARRY_YN',
                'DRCR_TYPE',
                'LEAF_YN',
                'USE_YN',
                'DESCRIPTION',
                'DESCRIPTION1',
                'DESCRIPTION2',
                'CCY',
                'TCO_COMPANY_PK',
                'STCODE_PK',
                'STCODE_CODE',
                'STCODE_NAME',
                'SUBCODE_PK',
                'SUBCODE_CODE',
                'SUBCODE_NAME',
                'LOCALCODE_PK',
                'LOCALCODE_CODE',
                'LOCALCODE_NAME',
                'CTRLGRP_PK',
                'CTRLGRP_CODE',
                'CTRLGRP_NAME',
                //item control 9
                'CUST_YN',
                'CUST_REMYN',
                'PL_YN',
                'BUDGET_YN',
                'BGCON_YN',
                'EMP_YN',
                'BANK_YN',
                'AC_TABLE_IO',
                'COMCARD_YN',
                //item type 3
                'REMARK',
                'STD_DATE',
                'END_DATE',
                //balance 1
                'CURENT_BALANCE',
            ];
        },
        onResetPacPk() {
            // this.mstData.PAC_PK = "";
            // this.mstData.PAC_CODE = "";
            // this.mstData.PAC_NAME = "";
            this.upperAccCode = "";
            this.upperAccName = "";
            this.upperAccPK = "";
        },
        onResetLocal() {
            this.mstData.LOCALCODE_PK = "";
            this.mstData.LOCALCODE_CODE = "";
            this.mstData.LOCALCODE_NAME = "";
        },
        onResetSubAcc() {
            this.mstData.SUBCODE_PK = "";
            this.mstData.SUBCODE_CODE = "";
            this.mstData.SUBCODE_NAME = "";
        },
        onResetSt() {
            this.mstData.STCODE_PK = "";
            this.mstData.STCODE_CODE = "";
            this.mstData.STCODE_NAME = "";
        },
        onResetCrtAcc() {
            this.mstData.CTRLGRP_PK = "";
            this.mstData.CTRLGRP_CODE = "";
            this.mstData.CTRLGRP_NAME = "";
        },
        onResetAcc() {
            this.mstData.AC_CD = "";
            this.mstData.AC_NM = "";
        },
        onResetACC1() {
            this.accCode2 = "";
            this.accName2 = "";
        },
        onResetACC2() {
            this.accCode3 = "";
            this.accName3 = "";
        },
        async tabChanged(val) {
            // console.log(val)
            if (val.tab.$attrs.tabid == '1') {
                this.onSearchItem();
            }
            // this.selectedTab = val.tab.$attrs.tabname;
        },
        async onSearchItem() {
            await this.createHeader();
            setTimeout(() => {
                this.$refs.gridItemAcc.loadData();
            }, 1000);
        },
        async createHeader() {
            const self = this;
            this.headerGrid = [{
                    dataField: 'TAC_ABITEM_PK',
                    caption: this.$t('tac_abitem_pk'),
                    visible: false,
                    width: '100',
                    allowEditing: false,
                },
                {
                    dataField: 'ITEM_NM',
                    caption: this.$t('ab_itemnm'),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: 'ITEM_LNM',
                    caption: this.$t('ab_itemlnm'),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: 'TAC_ABITEM_ALIAS',
                    caption: this.$t('ab_itemalias'),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: 'TAC_ABITEM_LALIAS',
                    caption: this.$t('ab_itemlalias'),
                    width: "150",
                    allowEditing: false,
                },
                {
                    dataField: 'DRCR_TYPE',
                    caption: this.$t('drcr'),
                    width: '150',
                    allowEditing: true,
                    lookup: {
                        displayExpr: 'CODE',
                        valueExpr: 'NAME',
                        dataSource: this.listDrCrItemAcc,
                    },
                },
                {
                    dataField: 'MANDATORY_YN',
                    caption: this.$t('mandatory_yn'),
                    dataType: 'checkbox',
                    allowEditing: true,
                },
                {
                    dataField: 'REMAINED_YN',
                    caption: this.$t('bal_yn'),
                    dataType: 'checkbox',
                    allowEditing: true,
                },
                {
                    dataField: 'PRINTABLE_YN',
                    caption: this.$t('print_yn'),
                    dataType: 'checkbox',
                    allowEditing: true,
                },
            ];
        },
    }
};
</script>
