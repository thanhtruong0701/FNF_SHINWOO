<template>
    <v-container fluid class="pa-0">
        <v-row no-gutters>
            <v-col cols="12">
                <v-tabs v-model="tab" left background-color="#6886b9" color="white">
                    <v-tab ref="accCdEntry">{{ $t("account_code_entry") }}</v-tab>
                    <v-tab ref="accCdInquiry">{{ $t("account_code_inquiry") }}</v-tab>
                    <v-tab ref="accCdIfrs" v-show="false">{{ $t("account_code_vas_ifrs") }}</v-tab>
                    <!--Tab Account Code Entry-->
                    <v-tab-item>
                        <template>
                            <v-container fluid class="pa-0">
                                <v-row no-gutters>
                                    <v-col cols="4" class="pr-1 pt-2">
                                        <v-row dense justify="start" align="start">
                                            <v-col cols="10">
                                                <date-picker :label="$t('date')" :defaultType="'today'"
                                                    @returnValue="date = $event"></date-picker>
                                            </v-col>
                                            <v-col cols="2">
                                                <div class="d-flex justify-end">
                                                    <BaseButton icon_type="search" :btn_text="$t('search')"
                                                        @onclick="onTab1Search" :disabled="isProcessing" />
                                                </div>
                                            </v-col>
                                        </v-row>
                                        <v-row dense>
                                            <v-col cols="12">
                                                <v-text-field dense v-model="accCode" clearable :label="$t('acc_code')"
                                                    hide-details></v-text-field>
                                            </v-col>
                                        </v-row>
                                        <v-row dense>
                                            <v-col cols="12">
                                                <v-card v-resize="onResize" :disabled="isRendering" outlined
                                                    class="overflow-y-80vh-container">
                                                    <v-card-text class="pa-0">
                                                        <!-- <v-slide-y-transition hide-on-leave> -->
                                                        <!-- <v-skeleton-loader type="list-item@10" v-if="!listTreeAcc.length"></v-skeleton-loader> -->
                                                        <v-treeview dense open-all :open="listTreeAcc" hoverable
                                                            class="pointer flex-shrink-1 text-caption" :active.sync="active"
                                                            item-key="PK" item-text="FORM_NM" :items="listTreeAcc"
                                                            item-children="childMenu" activatable transition return-object
                                                            @update:active="onSelectAccNode">
                                                            <template v-slot:prepend="{ item, open }">
                                                                <v-icon v-if="item.LEAF === 0">{{
                                                                    open ? "mdi-folder-plus" : "mdi-folder-plus"
                                                                }}</v-icon>
                                                                <v-icon v-else>mdi-folder</v-icon>
                                                            </template>
                                                        </v-treeview>
                                                        <!-- </v-slide-y-transition> -->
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
                                                        <v-col cols="2">
                                                            <v-text-field dense readonly v-model="mstData.PAC_CD"
                                                                :label="$t('upper_acc_cd')" hide-details></v-text-field>
                                                        </v-col>
                                                        <v-col cols="4">
                                                            <v-text-field dense v-model="mstData.PAC_NM" readonly
                                                                :label="$t('upper_acc_nm')" hide-details class="pa-0">
                                                            </v-text-field>
                                                        </v-col>
                                                        <v-col cols="1">
                                                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing"
                                                                @click="openItemTypeAccDialog">
                                                                <v-icon>mdi-image-filter-none</v-icon>
                                                            </v-btn>
                                                        </v-col>
                                                        <v-col cols="2">
                                                            <v-checkbox class="pt-0 mt-0" v-model="mstData.USE_YN"
                                                                :label="$t('active')" dense hide-details></v-checkbox>
                                                        </v-col>
                                                        <v-col cols="3" align="right">
                                                            <div class="d-flex justify-end">
                                                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')"
                                                                    :disabled="isProcessing" @onclick="onAddTab1" />
                                                                <BaseButton icon_type="delete" :btn_text="$t('delete')"
                                                                    :disabled="isProcessing" @onclick="onDeleteTab1" />
                                                                <BaseButton icon_type="save" :btn_text="$t('save')"
                                                                    :disabled="isProcessing" @onclick="onSaveTab1" />
                                                            </div>
                                                        </v-col>
                                                    </v-row>
                                                    <v-row dense>
                                                        <v-col cols="2">
                                                            <v-text-field dense readonly v-model="mstData.KIND_GRP"
                                                                hide-details :label="$t('ac_code2')"></v-text-field>
                                                        </v-col>
                                                        <v-col cols="3">
                                                            <v-text-field dense v-model="mstData.KIND_CD" clearable
                                                                hide-details @change="onEditAccCD"></v-text-field>
                                                        </v-col>
                                                        <v-col cols="5">
                                                            <v-text-field dense v-model="mstData.KIND_NM" clearable
                                                                hide-details :label="$t('acc_name')"></v-text-field>
                                                        </v-col>

                                                        <v-col cols="2">
                                                            <v-select dense hide-details item-value="CODE" item-text="NAME"
                                                                :label="$t('level')" :items="listLevel"
                                                                v-model="mstData.KIND_LEVEL"></v-select>
                                                        </v-col>
                                                    </v-row>

                                                    <v-row dense>
                                                        <v-col cols="5">
                                                            <v-text-field dense v-model="mstData.KIND_LNM" clearable
                                                                hide-details :label="$t('local_acnm')"></v-text-field>
                                                        </v-col>
                                                        <v-col cols="5">
                                                            <v-text-field dense v-model="mstData.KIND_KNM" clearable
                                                                hide-details :label="$t('kor_acnm')"></v-text-field>
                                                        </v-col>
                                                        <v-col cols="2">
                                                            <v-select dense hide-details item-value="CODE" item-text="NAME"
                                                                :label="$t('postsum_actype')" :items="listPostSum"
                                                                v-model="mstData.LEAF_YN"
                                                                @change="onSelectSummaryOrPosting"></v-select>
                                                        </v-col>
                                                    </v-row>
                                                    <v-row dense>
                                                        <v-col cols="4">
                                                            <v-text-field hide-details dense :label="$t('desc')"
                                                                v-model="mstData.REMARK" clearable></v-text-field>
                                                        </v-col>
                                                        <v-col cols="4">
                                                            <v-text-field hide-details dense :label="$t('local_desc')"
                                                                v-model="mstData.REMARK_L" clearable></v-text-field>
                                                        </v-col>
                                                        <v-col cols="4">
                                                            <v-text-field hide-details dense :label="$t('korea_desc')"
                                                                v-model="mstData.REMARK_K" clearable></v-text-field>
                                                        </v-col>
                                                    </v-row>
                                                    <v-row dense align="center">
                                                        <v-col cols="6">
                                                            <v-text-field dense readonly
                                                                v-model="this.mstData.TAC_STCODE_PK"
                                                                v-show="false"></v-text-field>
                                                            <v-text-field dense readonly v-model="mstData.M_CODE"
                                                                :label="$t('st_code')" hide-details
                                                                @dblclick="openSTAccDialog">
                                                                <template v-slot:append>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="openSTAccDialog">mdi-image-filter-none</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="onResetSt">mdi-eraser</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                </template>
                                                            </v-text-field>
                                                        </v-col>
                                                        <v-col cols="6">
                                                            <v-text-field dense readonly
                                                                v-model="this.mstData.TAC_STCODE_REV_PK"
                                                                v-show="false"></v-text-field>
                                                            <v-text-field dense readonly v-model="mstData.M_CODE_REV"
                                                                :label="$t('st_code_rev')" hide-details
                                                                @dblclick="openSTAccREVDialog">
                                                                <template v-slot:append>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="openSTAccREVDialog">mdi-image-filter-none</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="onResetStREV">mdi-eraser</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                </template>
                                                            </v-text-field>
                                                        </v-col>
                                                    </v-row>

                                                    <v-row dense align="center">
                                                        <v-col cols="10">
                                                            <BaseSelect :label="$t('trans_type_ap')"
                                                                v-model="mstData.TAC_ABTRTYPE_PK_AP"
                                                                :lstData="transTypeListAP" item-value="PK" item-text="NAME"
                                                                @change="onChangeTransAP">
                                                            </BaseSelect>
                                                        </v-col>
                                                    </v-row>
                                                    <v-row dense align="center">
                                                        <v-col cols="4">
                                                            <BaseInput :label="$t('account_ar')" v-model="txt_AccCd_DR_AP"
                                                                @dblClick="$refs.accountDialog1.dialogIsShow = true">
                                                                <template v-slot:append>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="$refs.accountDialog1.dialogIsShow = true">mdi-window-restore</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="txt_AccNm_DR_AP = '', txt_AccCd_DR_AP = '', txt_AccPk_DR_AP = ''">mdi-eraser</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                </template>
                                                            </BaseInput>
                                                        </v-col>
                                                        <v-col cols="4">
                                                            <BaseInput :label="$t('account_cr_rev')"
                                                                v-model="txt_AccCd_CR_REV_AP"
                                                                @dblClick="$refs.accountDialog2.dialogIsShow = true">
                                                                <template v-slot:append>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="$refs.accountDialog2.dialogIsShow = true">mdi-window-restore</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="txt_AccNm_CR_REV_AP = '', txt_AccCd_CR_REV_AP = '', txt_AccPk_CR_REV_AP = ''">mdi-eraser</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                </template>
                                                            </BaseInput>
                                                        </v-col>
                                                        <v-col cols="4">
                                                            <BaseInput :label="$t('account_cr_vat')"
                                                                v-model="txt_AccCd_CR_VAT_AP"
                                                                @dblClick="$refs.accountDialog3.dialogIsShow = true">
                                                                <template v-slot:append>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="$refs.accountDialog3.dialogIsShow = true">mdi-window-restore</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="txt_AccNm_CR_VAT_AP = '', txt_AccCd_CR_VAT_AP = '', txt_AccPk_CR_VAT_AP = ''">mdi-eraser</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                </template>
                                                            </BaseInput>
                                                        </v-col>
                                                    </v-row>
                                                    <v-row dense align="center">
                                                        <v-col cols="10">
                                                            <BaseSelect :label="$t('trans_type_ar')"
                                                                v-model="mstData.TAC_ABTRTYPE_PK_AR"
                                                                :lstData="transTypeListAR" item-value="PK" item-text="NAME"
                                                                @change="onChangeTransAR">
                                                            </BaseSelect>
                                                        </v-col>
                                                    </v-row>
                                                    <v-row dense align="center">
                                                        <v-col cols="4">
                                                            <BaseInput :label="$t('account_ar')" v-model="txt_AccCd_DR_AR"
                                                                @dblClick="$refs.accountDialog1.dialogIsShow = true">
                                                                <template v-slot:append>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="$refs.accountDialog1.dialogIsShow = true">mdi-window-restore</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="txt_AccNm_DR_AR = '', txt_AccCd_DR_AR = '', txt_AccPk_DR_AR = ''">mdi-eraser</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                </template>
                                                            </BaseInput>
                                                        </v-col>
                                                        <v-col cols="4">
                                                            <BaseInput :label="$t('account_cr_rev')"
                                                                v-model="txt_AccCd_CR_REV_AR"
                                                                @dblClick="$refs.accountDialog2.dialogIsShow = true">
                                                                <template v-slot:append>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="$refs.accountDialog2.dialogIsShow = true">mdi-window-restore</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="txt_AccNm_CR_REV_AR = '', txt_AccCd_CR_REV_AR = '', txt_AccPk_CR_REV_AR = ''">mdi-eraser</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                </template>
                                                            </BaseInput>
                                                        </v-col>
                                                        <v-col cols="4">
                                                            <BaseInput :label="$t('account_cr_vat')"
                                                                v-model="txt_AccCd_CR_VAT_AR"
                                                                @dblClick="$refs.accountDialog3.dialogIsShow = true">
                                                                <template v-slot:append>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="$refs.accountDialog3.dialogIsShow = true">mdi-window-restore</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                    <v-tooltip bottom>
                                                                        <template v-slot:activator="{ on }">
                                                                            <v-icon v-on="on" :color="currentTheme"
                                                                                @click="txt_AccNm_CR_VAT_AR = '', txt_AccCd_CR_VAT_AR = '', txt_AccPk_CR_VAT_AR = ''">mdi-eraser</v-icon>
                                                                        </template>
                                                                    </v-tooltip>
                                                                </template>
                                                            </BaseInput>
                                                        </v-col>
                                                    </v-row>
                                                    <v-row dense align="center">
                                                        <v-col cols="12">
                                                            <div class="d-flex justify-end">
                                                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')"
                                                                    :disabled="isProcessing" @onclick="onAddTab1Details" />
                                                                <BaseButton icon_type="save" :btn_text="$t('save')"
                                                                    :disabled="isProcessing" @onclick="onSaveTab1Details" />
                                                                <BaseButton icon_type="delete" :btn_text="$t('delete')"
                                                                    :disabled="isProcessing" @onclick="onDeleteTab1Details" />
                                                                
                                                            </div>
                                                        </v-col>
                                                    </v-row>
                                                    <v-row dense align="center">
                                                        <v-col cols="12">
                                                            <BaseGridView column-resizing-mode="widget" 
                                                                ref="gridDetailsTab1"
                                                                :auto_load="false" 
                                                                :multiselect="true"
                                                                :selectionmode="'checkbox'"
                                                                :max_height="limitHeight - 360" 
                                                                :header="[
                                                                    { dataField: 'COMPANY_CD', caption: this.$t('company_cd'), width: '100', allowEditing: true },
                                                                    { dataField: 'COMPANY_NM', caption: this.$t('company_nm'), width: '200',allowEditing: true },
                                                                    { dataField: 'CUSTOMER_CD', caption: this.$t('customer_cd'),width: '100', allowEditing: true }, 
                                                                    { dataField: 'CUSTOMER_NM', caption: this.$t('customer_nm'),width: '200', allowEditing: true },
                                                                    { dataField: 'TAX_CODE', caption: this.$t('tax_code'),width: '150', allowEditing: true },
                                                                    { dataField: 'KIND_CD', caption: this.$t('kind_cd'), visible: false, width: '0', allowEditing: true },
                                                                    { dataField: 'KIND_NM', caption: this.$t('kind_nm'),visible: false, width: '0', allowEditing: true },
                                                                    { dataField: 'KIND_KNM', caption: this.$t('kind_knm'),visible: false, width: '0', allowEditing: true },
                                                                    { dataField: 'KIND_LNM', caption: this.$t('kind_lnm'),visible: false, width: '0', allowEditing: true },
                                                                    { dataField: 'STD_DATE', caption: this.$t('STD_DATE'), width: '100', allowEditing: true, dataType:'date' },
                                                                    { dataField: 'END_DATE', caption: this.$t('END_DATE'), width: '100', allowEditing: true, dataType:'date' },
                                                                    { dataField: 'USE_YN_KIND', caption: this.$t('USE_YN_KIND'), width: '100', allowEditing: true, dataType:'checkbox' },
                                                                    { dataField: 'TAC_ABTRTYPE_AP', caption: this.$t('tac_abtrtype_ap'), width: '200', allowEditing: true },
                                                                    { dataField: 'TAC_ABTRTYPE_AR', caption: this.$t('tac_abtrtype_ar'), width: '200', allowEditing: true },
                                                                ]"
                                                                sel_procedure="AC_SEL_8015080_7_NOCACHE"
                                                                upd_procedure="ac_upd_6097030_8" :filter_paras="[
                                                                    this.accPK
                                                                ]" 
                                                                :update_paras="[
                                                                    'TAC_BP_BIZ_KIND_PK',																
                                                                    'TCO_COMPANY_PK',
                                                                    'TCO_BUSPARTNER_PK',
                                                                    'TAX_CODE',
                                                                    'CUSTOMER_NM',
                                                                    'TAC_BIZ_KIND_PK',
                                                                    'KIND_CD',
                                                                    'KIND_NM',
                                                                    'KIND_KNM',
                                                                    'KIND_LNM',
                                                                    'STD_DATE',
                                                                    'END_DATE',
                                                                    'USE_YN_KIND',
                                                                    'TAC_ABTRTYPE_PK_AP', 
                                                                    'TAC_ABTRTYPE_PK_AR'
                                                                ]"
                                                            />
                                                        </v-col>
                                                    </v-row>
                                                </v-col>
                                            </v-row>
                                        </v-container>
                                    </v-col>
                                </v-row>
                            </v-container>
                        </template>
                    </v-tab-item>
                    <!--Tab Account Code Inquiry-->
                    <v-tab-item>
                        <template>
                            <v-container fluid class="pa-0">
                                <v-row no-gutters>
                                    <v-col cols="12" class="pt-2">
                                        <v-row dense justify="start">
                                            <v-col cols="3">
                                            </v-col>
                                            <v-col cols="5">
                                                <v-row no-gutters>
                                                    <v-col md="4">
                                                        <v-text-field dense v-model="accCode2" clearable
                                                            :label="$t('acc_code')" hide-details></v-text-field>
                                                    </v-col>
                                                    <v-col md="6" class="pl-3">
                                                        <v-text-field dense v-model="accName2" readonly
                                                            :label="$t('acc_name')" hide-details></v-text-field>
                                                    </v-col>
                                                    <v-col md="2">
                                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing"
                                                            @click="openAccDialog">
                                                            <v-icon>mdi-image-filter-none</v-icon>
                                                        </v-btn>
                                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing"
                                                            @click="onResetSearchTab2">
                                                            <v-icon>mdi-eraser</v-icon>
                                                        </v-btn>
                                                    </v-col>
                                                </v-row>
                                            </v-col>
                                            <v-col cols="1">
                                                <BaseCheckbox :label="$t('use_yn')" v-model="chkUserYN" true-value="Y"
                                                    false-value="N" />
                                            </v-col>
                                            <v-col cols="3">
                                                <div class="d-flex justify-end">
                                                    <BaseButton icon_type="search" :btn_text="$t('search')"
                                                        @onclick="onTab2Search" :disabled="isProcessing" />
                                                    <BaseButton icon_type="add_new" :btn_text="$t('addnew')"
                                                        :disabled="isProcessing" @onclick="onAddTab2" />
                                                    <BaseButton icon_type="delete" :btn_text="$t('delete')"
                                                        :disabled="isProcessing" @onclick="onDeleteTab2" />
                                                    <BaseButton icon_type="save" :btn_text="$t('save')"
                                                        :disabled="isProcessing" @onclick="onSaveTab2" />
                                                    <BaseButton icon_type="excel" :btn_text="$t('excel')"
                                                        :disabled="isProcessing" @onclick="onExcel" />
                                                </div>

                                            </v-col>
                                        </v-row>
                                        <DataGridView ref="gridTab2" :header="[
                                            { dataField: 'UKIND_CD', caption: this.$t('upper_acc_cd'), width: '100', allowEditing: true },
                                            { dataField: 'KIND_CD', caption: this.$t('acc_code'), allowEditing: true },
                                            { dataField: 'KIND_NM', caption: this.$t('acc_name'), allowEditing: true },
                                            { dataField: 'KIND_LNM', caption: this.$t('local_acnm'), allowEditing: true },
                                            { dataField: 'KIND_KNM', caption: this.$t('kor_acnm'), allowEditing: true },
                                            { dataField: 'LEAF_YN', caption: this.$t('postsum_actype'), allowEditing: true },
                                            { dataField: 'KIND_LEVEL', caption: this.$t('level'), allowEditing: true },
                                        ]" sel_procedure="AC_SEL_8015080_6_NOCACHE"
                                            upd_procedure="ac_upd_8015080_2" :struct_obj="['PK',
                                            'P_PK',
                                            'UKIND_CD',
                                            'KIND_CD',
                                            'KIND_NM',
                                            'KIND_LNM',
                                            'KIND_KNM',
                                            'LEAF_YN',
                                            'KIND_LEVEL']" 
                                        select_mode="MultipleHideBox" 
                                        :update_paras="['PK',
                                                        'P_PK',
                                                        'UKIND_CD',
                                                        'KIND_CD',
                                                        'KIND_NM',
                                                        'KIND_LNM',
                                                        'KIND_KNM',
                                                        'LEAF_YN',
                                                        'KIND_LEVEL']"                                  
                                        :paste_cols="[  'UKIND_CD',
                                                        'KIND_CD',
                                                        'KIND_NM',
                                                        'KIND_LNM',
                                                        'KIND_KNM',
                                                        'LEAF_YN',
                                                        'KIND_LEVEL']" 
                                        :auto_load="false"
                                        :filter_paras="[this.accCode2, this.chkUserYN]"
                                        @onSelectionChanged="selectionGridTab2"
                                        @onRowPrepared="onFillBackgroundAccCodeInq" />
                                    </v-col>
                                </v-row>
                            </v-container>
                        </template>
                    </v-tab-item>
                </v-tabs>
            </v-col>
        </v-row>
        <account-dialog ref="accountDialog" @returnAccountInfo="getUppAccDialog"></account-dialog>

        <account-dialog ref="accountDialog2" @returnAccountInfo="getAccCodeItem"></account-dialog>

        <account-dialog ref="accountDialog3" @returnAccountInfo="getAccCodeAccCodeIFRS"></account-dialog>

        <itemaccount-dialog ref="dlgItemAcc" @returnItemAccountInfo="returnItemAccountInfo"></itemaccount-dialog>

        <delete-dialog ref="deleteDialog1" :deleteProps="deleteProps1" @returnDeletedItem="removeDeletedItem1">
        </delete-dialog>
        <delete-dialog ref="deleteAccCodeInq" :deleteProps="deletePropsTab2" @returnDeletedItem="removeAccCodeInq">
        </delete-dialog>
        <delete-dialog ref="deleteDialog3" :deleteProps="deleteProps3" @returnDeletedItem="removeDeletedItem3">
        </delete-dialog>
        <alert-dialog ref="alertDialog"></alert-dialog>
        <account-st-dialog ref="accountDialog6" @returnAccountInfo="getSTAccountCode"
            :sel_pro="storeProcedure"></account-st-dialog>
        <account-st-rev-dialog ref="accountDialog7" @returnAccountInfo="getSTAccountREVCode"
            :sel_pro="storeProcedure"></account-st-rev-dialog>
        <partner-for-company-dialog ref="partnerForCompany" @callBackData="onSelectItemInfo" :multiSelectMode="true" :tac_biz_kind_pk="this.accPK"
            :sel_pro="storeProcedure"></partner-for-company-dialog>
    </v-container>
</template>

<script>
import listToTree from "list-to-tree-lite";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog.vue";
import AccountDialog from "@/components/dialog/AccountKindDialog.vue";
import AccountStDialog from "@/components/dialog/SubAccountDialog.vue";
import ItemAccountDialog from "@/components/dialog/ItemAccountKindDialog.vue";
import AlertDialog from '@/components/dialog/AlertDialog';
import DatePicker from "@/components/control/DatePicker.vue";
import DataGridView from '@/components/control/DataGridView.vue'
import {
    exportDataGrid
} from 'devextreme/excel_exporter';
import saveAs from 'file-saver';
import ExcelJS from 'exceljs';

import moment from "moment";

export default {
    layout: "default",
    middleware: "user",

    components: {
        CellGridCheckbox,
        "account-st-rev-dialog": AccountStDialog,
        "account-st-dialog": AccountStDialog,
        "account-dialog": AccountDialog,
        "delete-dialog": DeleteDialog,
        "itemaccount-dialog": ItemAccountDialog,
        "date-picker": DatePicker,
        DataGridView,
        AlertDialog,
        "partner-for-company-dialog": () => import("@/components/dialog/PartnerForCompany"),
    },

    data: () => ({
        //account dialog
        accountDialog: false,
        itemAccountDialog: false,

        // Tab 1
        // searched fields
        date: "",
        menu: false,
        accCode: "",
        listTreeAcc: [],
        selectedAccNode: [],
        active: [],

        //data source
        companyList: [],
        listLevel: [],
        listCcy: [],
        listDrCrItemAcc: [],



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

        //Process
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
        accPK: 0,
        accountCodeDtl: [],
        upperAccCode: "",
        upperAccName: "",
        upperAccPK: "",
        chkActive: true,
        accountCode: "",
        txt_ACCD1: "",
        selectedLevel: "",
        accountName: "",
        localACNM: "",
        selBalType: "",
        korACNM: "",
        descEng: "",
        localDesc: "",
        korDesc: "",
        chkCustomer: false,
        chkCustBal: false,
        chkProfCost: false,
        chkBudget: false,
        chkBudgetCtrl: false,
        chkEmpCtrl: false,
        chkBankCtrl: false,
        chkOffBalSheetAcc: false,
        chkCardCtrl: false,
        itemTypeDesc: "",
        currBal: "",
        selPLType: "",
        selBudgetType: "",
        selAcType: "",
        selAcGrp: "",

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
        chkUserYN: "Y",
        selectedAccCodeInqKeys: [],
        cbo_ReportExcel: [],

        // tab 3
        selectedCompany3: "",
        accCode3: "",
        accName3: "",

        // tab Item Type from date and to date
        menu1: false,
        date1: "",
        menu2: false,
        date2: "",

        //Delete Dialog
        deleteProps1: [],
        deletePropsTab2: [],
        deleteProps3: [],

        selectedAcCDTab1: [],
        bookCcy: "VND",
        mstData: {},
        mstPara: [],
        listPostSum: [{
            CODE: "Y",
            NAME: "Posting"
        },
        {
            CODE: "N",
            NAME: "Summary"
        }
        ],
        storeProcedure: "",
        transTypeListAP: [],
        transTypeListAR: [],

        txt_AccNm_DR_AP: '',
        txt_AccCd_DR_AP: '',
        txt_AccPk_DR_AP: '',
        txt_AccNm_CR_REV_AP: '',
        txt_AccCd_CR_REV_AP: '',
        txt_AccPk_CR_REV_AP: '',
        txt_AccNm_CR_VAT_AP: '',
        txt_AccCd_CR_VAT_AP: '',
        txt_AccPk_CR_VAT_AP: '',

        txt_AccNm_DR_AR: '',
        txt_AccCd_DR_AR: '',
        txt_AccPk_DR_AR: '',
        txt_AccNm_CR_REV_AR: '',
        txt_AccCd_CR_REV_AR: '',
        txt_AccPk_CR_REV_AR: '',
        txt_AccNm_CR_VAT_AR: '',
        txt_AccCd_CR_VAT_AR: '',
        txt_AccPk_CR_VAT_AR: '',
        dynamicHeader: [],
        codeLabel: "",
        nameLabel: "",
        dialogTitle: "",
        procedure: "",
        moreParas: null,
        autoSearch: false,
        listLabel: "",
        listData: [],
        multiSelectMode: false,
    }),

    created() {
        this.initMasterData();
        this.getListLevel();

    },

    computed: {
      
        getUser: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 220;
        },
        limitHeightItem() {
            return this.windowHeight - 550;
        }
    },

    mounted() {
        const user = this.getUser;

        this.selectedCompany3 = user.TCO_COMPANY_PK;

        this.onTab1Search();
    },

    methods: {

        selectionGridTab3() {
            let i = 1;
        },

        addNewAccCdInq() {

        },
        //set disabled cho not Add trong Item Account
        onSelectSummaryOrPosting() {
            if (this.mstData.LEAF_YN === "Y") this.disabledItemAcc = false;
            else this.disabledItemAcc = true;
        },
        async onExcel() {
            //var report_info = this.cbo_ReportExcel.find(x => x.CODE == this.sel_ReportExcel); cbo_excell;
            const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany2);
            var report_info = cbo_ReportExcel.find(x => x.CODE == "6015010_T2");
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            //this.accCode2 ? this.accCode2.trim() : "";
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: "",
                P_ACC_CODE: this.accCode2 ? this.accCode2.trim() : "",
                P_ACC_NAME: this.accName2,
                P_USE_YN: this.chkUserYN,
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

        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                KIND_GRP: "",
                KIND_CD: "",
                PAC_PK: "",
                KIND_LEVEL: "",
                KIND_NM: "",
                KIND_LNM: "",
                KIND_KNM: "",
                REMARK: "",
                REMARK_L: "",
                REMARK_K: "",
                LEAF_YN: "",
                STD_DATE: new Date().toISOString().substr(0, 10),
                END_DATE: new Date().toISOString().substr(0, 10),
                USE_YN: "",
                LEVEL_MINUS: "",
                TAC_STCODE_PK: "",
                M_CODE: "",
                M_NAME: "",
                TAC_STCODE_REV_PK: "",
                M_CODE_REV: "",
                M_NAME_REV: "",
                TAC_ABTRTYPE_PK_AP: "",
                TAC_ABTRTYPE_PK_AR: ""


            };
            this.mstPara = [
                "_rowstatus",
                "PK",
                "PAC_PK",
                "KIND_GRP",
                "KIND_CD",
                "KIND_LEVEL",
                "KIND_NM",
                "KIND_LNM",
                "KIND_KNM",
                "LEAF_YN",
                "REMARK",
                "REMARK_L",
                "REMARK_K",
                "STD_DATE",
                "END_DATE",
                "USE_YN",
                "TAC_STCODE_PK",
                "M_CODE",
                "M_NAME",
                "TAC_STCODE_REV_PK",
                "M_CODE_REV",
                "M_NAME_REV",
                "TAC_ABTRTYPE_PK_AP",
                "TAC_ABTRTYPE_PK_AR"
            ];
        },

        openAccDialogTab3() {
            this.$refs.accountDialog3.dialogIsShow = true;
        },

        getAccCodeAccCodeIFRS(item) {
            this.accCode3 = item.AC_CD;
            this.accName3 = item.AC_NM;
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

        onResetSt() {
            this.mstData.TAC_STCODE_PK = "";
            this.mstData.M_CODE = "";
            this.mstData.M_NAME = "";
        },

        onResetStREV() {
            this.mstData.TAC_STCODE_REV_PK = "";
            this.mstData.M_CODE_REV = "";
            this.mstData.M_NAME_REV = "";
        },

        onTab3Search() {
            this.getAccCodeInq();
        },

        removeDeletedItem3() {
            let i = 1;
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
            this.accCode2 = item.AC_CD;
            this.accName2 = item.AC_NM;
        },

        openAccDialog() {
            this.$refs.accountDialog2.dialogIsShow = true;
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

        async onAddTab1Details() {
            this.$refs.partnerForCompany.dialogIsShow = true;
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
                TCO_COMPANY_PK: ""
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
            let p_ac_cd = this.accCode2 ? this.accCode2.trim() : "";
            let pa = [p_ac_cd];
            this.$refs.gridTab2.loadData();
        },

        async getListAccCodeInq(paramsData) {
            const dso = {
                type: "grid",
                selpro: "AC_SEL_6015010_ACC_INQUIRY",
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
            //console.log(v_treeView)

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
        selectionItemAcc({
            selectedRowsData
        }) {
            this.selectedItemAccKeys = selectedRowsData.map(x => x.PK);
        },

        async onSaveItemAccount() {
            const dataIsModified = this.listItemAcc.some(x => x._rowstatus !== "");

            if (dataIsModified) {
                this.$refs.gridItemAcc.instance.saveEditData();

                const dso = {
                    type: "grid",
                    selpro: "ac_sel_6015010_abacctitem",
                    updpro: "ac_upd_6015010_abacctitem",
                    para: [this.accPK],
                    elname: [
                        "_rowstatus",
                        "PK",
                        "TAC_ABACCTCODE_PK",
                        "TAC_ABITEM_PK",
                        "TAC_ABITEM_ALIAS",
                        "TAC_ABITEM_LALIAS",
                        "DRCR_TYPE",
                        "MANDATORY_YN",
                        "REMAINED_YN",
                        "PRINTABLE_YN"
                    ],
                    requirecol: ["DRCR_TYPE"],
                    data: this.listItemAcc
                };
                const result = await this._dsoCall(dso, "update", true);
                if (result) {
                    this.listItemAcc = result;
                }
                this.$refs.gridItemAcc.instance.clearSelection();
            }
        },

        onDeleteItemAccount() {
            //alert('test')

            for (let i = 0; i < this.listItemAcc.length; i++) {
                const v_row = this.listItemAcc[i];

                for (let j = 0; j < this.selectedItemAccKeys.length; j++) {
                    const v_PK = this.selectedItemAccKeys[j];

                    if (v_PK === v_row.PK) {
                        if (v_row._rowstatus !== "d") {
                            v_row._rowstatus = "d";

                            this.setMarkedDeleteRowColor("gridItemAcc", true, i);
                        }
                    }
                }
            }
        },
        openSTAccDialog() {
            this.storeProcedure = "AC_SEL_ACCT_POPUP_6015018";
            this.$refs.accountDialog6.dialogIsShow = true;
        },

        openSTAccREVDialog() {
            this.storeProcedure = "AC_SEL_ACCT_POPUP_6015018";
            this.$refs.accountDialog7.dialogIsShow = true;
        },
        // open Item Account Dialog
        openItemAccDialog(item) {
            this.$refs.dlgItemAcc.dialogIsShow = true;

            this.selectedItemAcc = {
                ...item
            };
        },

        returnItemAccountInfo(items) {
            console.log("returnItemAccountInfo");
            if (items.length) {
                items.forEach(item => {
                    // Replace items that exist
                    const itemAccIdx = this.listItemAcc.findIndex(x => x.PK === this.selectedItemAcc.PK)
                    if (itemAccIdx > -1) {
                        if (!this.listItemAcc[itemAccIdx]._rowstatus) {
                            this.listItemAcc[itemAccIdx]._rowstatus = "u"
                        }
                        this.listItemAcc[itemAccIdx].ITEM_NM = item.ITEM_NM;
                        this.listItemAcc[itemAccIdx].ITEM_LNM = item.ITEM_LNM;
                        this.listItemAcc[itemAccIdx].TAC_ABITEM_PK = item.PK;
                        this.listItemAcc[itemAccIdx].TAC_ABITEM_ALIAS = item.ITEM_NM;
                        this.listItemAcc[itemAccIdx].TAC_ABITEM_LALIAS = item.ITEM_LNM;
                        this.selectedItemAcc = ''
                    }
                    // Add new unexist items
                    else {
                        const newData = {
                            _rowstatus: 'i',
                            PK: this._uniqueID(),
                            TAC_ABACCTCODE_PK: this.accPK,
                            ITEM_NM: item.ITEM_NM,
                            ITEM_LNM: item.ITEM_LNM,
                            TAC_ABITEM_PK: item.PK,
                            TAC_ABITEM_ALIAS: item.ITEM_NM,
                            TAC_ABITEM_LALIAS: item.ITEM_LNM,
                            DRCR_TYPE: "A",
                            MANDATORY_YN: "N",
                            REMAINED_YN: "N",
                            PRINTABLE_YN: "Y"
                        }
                        this.listItemAcc.unshift(newData)
                    }
                });
            } else {
                // Replace items that exist
                const itemAccIdx = this.listItemAcc.findIndex(x => x.PK === this.selectedUserPK)
                if (itemAccIdx > -1) {
                    if (!this.listItemAcc[itemAccIdx]._rowstatus) {
                        this.listItemAcc[itemAccIdx]._rowstatus = "u"
                    }
                    this.listItemAcc[itemAccIdx].ITEM_NM = items.ITEM_NM;
                    this.listItemAcc[itemAccIdx].ITEM_LNM = items.ITEM_LNM;
                    this.listItemAcc[itemAccIdx].TAC_ABITEM_PK = items.PK;
                    this.listItemAcc[itemAccIdx].TAC_ABITEM_ALIAS = items.ITEM_NM;
                    this.listItemAcc[itemAccIdx].TAC_ABITEM_LALIAS = items.ITEM_LNM;
                    this.selectedItemAcc = ''
                }
            }
            console.log(this.listItemAcc);
        },

        // add item account tren grid
        onAddItemAccount() {
            this.listItemAcc.unshift({
                _rowstatus: "i",
                PK: this._uniqueID(),
                TAC_ABACCTCODE_PK: this.accPK,
                TAC_ABITEM_PK: "",
                ITEM_NM: "",
                ITEM_LNM: "",
                TAC_ABITEM_ALIAS: "",
                TAC_ABITEM_LALIAS: "",
                DRCR_TYPE: "A",
                MANDATORY_YN: "N",
                REMAINED_YN: "N",
                PRINTABLE_YN: "Y"
            });

            //this.$refs.gridItemAcc.instance.addRow()
        },

        // Check tren grid va set row status la u
        checkUpdItemAcc(data) {
            if (!data.cancel) {
                if (data.data._rowstatus !== "i") {
                    data.data._rowstatus = "u";
                }
            }
        },

        valueChanged(e, colName, rowPK) {
            const newValue = e ? "Y" : "N";
            this.changeValue(newValue, colName, rowPK, true);
            if (colName === "REMAINED_YN") {
                if (e) {
                    this.changeValue("Y", "MANDATORY_YN", rowPK, true);
                }
            }
        },

        changeValue(value, key, pk, isModified) {
            this.listItemAcc.map((item, index) => {
                if (item.PK === pk) {
                    this.$set(item, key, value);
                    if (isModified && item.PK) {
                        if (item._rowstatus === "") {
                            item._rowstatus = "u";
                        }
                    }
                }
            });
        },

        onSelectAccNode() {
            //this.listItemAcc = [];
            if (!this.active.length) {
                this.selectedAccNode = [];
                this.accPK = "";
            } else {
                this.selectedAccNode = {
                    ...this.active[0]
                };
                this.accPK = this.selectedAccNode.PK;
                this.getAccountCodeByPK();
            }
        },

        //Get thong tin tu AccountDialog
        getUppAccDialog(item) {
            if (item) {
                //console.log(item)
                this.upperAccCode = item.AC_CD;
                this.upperAccName = item.AC_NM;
                this.upperAccPK = item.PK;
                //this.selectedLevel = item.AC_LEVEL
                this.selBalType = item.DRCR_TYPE ? item.DRCR_TYPE : "";
                this.chkCustomer = item.CUST_YN === "Y" ? true : false;
                this.chkCustBal = item.CUST_REMYN === "Y" ? true : false;
                this.chkProfCost = item.PL_YN === "Y" ? true : false;

                this.selPLType = item.PL_TYPE ? item.PL_TYPE : "";
                this.selBudgetType = item.BUDGET_TYPE ? item.BUDGET_TYPE : "";
                this.selAcType = item.AC_TYPE ? item.AC_TYPE : "";
                this.selAcGrp = item.AC_GRP ? item.AC_GRP : "";
            } else {
                this.upperAccCode = "";
                this.upperAccName = "";
                this.upperAccPK = "";
                //this.selectedLevel = item.AC_LEVEL
                this.selBalType = "";
                this.chkCustomer = false;
                this.chkCustBal = false;
                this.chkProfCost = false;

                this.selPLType = "";
                this.selBudgetType = "";
                this.selAcType = "";
                this.selAcGrp = "";
            }
        },

        //Mo accountDialog
        openItemTypeAccDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },

        onEditAccCD() {
            let a = "";
            a = this.txt_ACCD1 ? this.txt_ACCD1 : "";



            this.accountCode = a;
        },

        onDeleteTab1() {
            //alert('1')
            this.$refs.deleteDialog1.dialogIsShow = true;

            //this.deleteProps1 = []
            this.deleteProps1 = {
                proc: "ac_upd_8015080_3",
                para: [
                    'd',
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
                    ''
                ],
                arrayName: "ok"
            };
        },

        removeDeletedItem1(deletedItemPK, arrayName) {
            if (deletedItemPK > 0) {
                this.getTreeViewList();
            }
        },

        // add new free from Account Code Entry
        onAddTab1() {
            if (this.mstData.LEAF_YN === "N") {
                let newRow = {
                    PK: Date.now(),
                    P_PK: this.mstData.PK,
                    PAC_CD: this.mstData.PAC_CD,
                    PAC_NM: this.mstData.PAC_NM,
                    KIND_GRP: this.mstData.KIND_GRP,
                    KIND_CD: "",
                    KIND_LEVEL: (parseFloat(this.mstData.AC_LEVEL) + 1).toString(),
                    KIND_NM: "",
                    KIND_LNM: "",
                    KIND_KNM: "",
                    LEAF_YN: "",
                    REMARK: "",
                    REMARK_L: "",
                    REMARK_K: "",
                    STD_DATE: "",
                    END_DATE: "",
                    USE_YN: "Y",
                    TAC_STCODE_PK: "",
                    M_CODE: "",
                    M_NAME: "",
                    TAC_STCODE_REV_PK: "",
                    M_CODE_REV: "",
                    M_NAME_REV: "",
                    _rowstatus: "i"
                };
                this.mstData = newRow;
            } else {
                this.showNotification("danger", this.$t("addchild_postingacc"));
            }
        },

        onTab1Search() {
            this.getTreeViewList();
        },
        getSTAccountCode(item) {
            this.mstData.TAC_STCODE_PK = item.PK;
            this.mstData.M_CODE = item.AC_CD + " - " + item.AC_NM;
            // this.mstData.M_NAME = item.AC_NM;
        },
        getSTAccountREVCode(item) {
            console.log(item);
            console.log(this.mstData);
            this.mstData.TAC_STCODE_REV_PK = item.PK;
            this.mstData.M_CODE_REV = item.AC_CD + " - " + item.AC_NM;
            // this.mstData.M_NAME_REV = item.AC_NM;
            // console.log(this.mstData);
        },

        //Save data
        async onSaveTab1() {
            let v_invalid = false;
            let v_count = 0;

            //let l_accd = this.accountCode ? this.accountCode.trim().toUpperCase() :  "";
            //v_count++;
            if (this.mstData.KIND_CD == "") {
                this.showNotification(
                    "danger",
                    this.$t("req_accd", "8015080"),
                    ""
                );
                v_invalid = true;
            } else {
                //v_count++;
                // let l_ac_level = this.selectedLevel ? this.selectedLevel : "";
                if (this.mstData.LEAF_YN == "") {
                    this.showNotification(
                        "danger",
                        this.$t("red_ac_level", "8015080"),
                        ""
                    );
                    v_invalid = true;
                } else {
                    // let l_acnm = this.accountName ? this.accountName.trim() : "";
                    //v_count++;
                    if (this.mstData.KIND_NM == "") {
                        this.showNotification(
                            "danger",
                            this.$t("req_acnm", "6015010"),
                            ""
                        );
                        v_invalid = true;
                    }
                }
            }
            //console.log(v_invalid);
            if (!v_invalid) {
                console.log(this.mstData._rowstatus);
                if (this.mstData._rowstatus !== "i" && this.mstData._rowstatus !== "d") {
                    this.mstData._rowstatus = "u";
                }
                const dsoo = {
                    type: "control",
                    selpro: "ac_sel_8015080_5_nocache",
                    updpro: "ac_upd_8015080_6",
                    para: [this.mstData.PK],
                    elname: this.mstPara,
                    data: this.mstData,
                };
                let row = await this._dsoCall(dsoo, "update", true);
                if (row) {
                    this.mstData = {
                        ...row,
                    };

                }

            }
        },

        //**************************************************/

        onResetSearchTab2() {
            this.accCode2 = "";
            this.accName2 = "";
        },

        async getTreeViewList() {
            try {
                this.isRendering = true;
                let pa = [];
                let p_dateTime = this.date.split("-").join("");
                let p_ac_cd = this.accCode ? this.accCode : "";
                pa = [p_dateTime, p_ac_cd];

                let {
                    data,
                    success,
                    message
                } = await this.$axios.$post(
                    "dso/callproc", {
                    proc: "ac_sel_8015080_4_nocache",
                    para: pa
                }
                );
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

            const dso_trans_type_ap = {
                type: "list",
                selpro: "AC_SEL_TRANS_TYPE_LIST",
                para: ["", "I"],
            };
            this.transTypeListAP = await this._dsoCall(dso_trans_type_ap, "select", false);


            const dso_trans_type_ar = {
                type: "list",
                selpro: "AC_SEL_TRANS_TYPE_LIST",
                para: ["", "O"],
            };
            this.transTypeListAR = await this._dsoCall(dso_trans_type_ar, "select", false);

            setTimeout(() => {
                this.onChangeTransAP();
                this.onChangeTransAR();
            }, 200);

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
            // console.log(result)
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }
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
                selpro: "ac_sel_8015080_1_nocache",
                para: [this.accPK]
            };
            let row = await this._dsoCall(dso, "select", false);
            if (row.length > 0) {
                this.mstData = {
                    ...row[0],
                };
                this.$refs.gridDetailsTab1.loadData();
            } else {
                this.selectedAccCodeEntry = [];
                this.listItemAcc = [];
            }
        },
        async onChangeTransAP() {

            const dso_acc_list = {
                type: "list",
                selpro: "AC_SEL_ACCOUNT_LIST",
                para: [this.mstData.TAC_ABTRTYPE_PK_AP],
            };
            let list_acc = await this._dsoCall(dso_acc_list, "select", false);

            if (list_acc.length > 0) {
                for (let i = 0; i < list_acc.length; i++) {
                    if (i == 0) {
                        this.txt_AccCd_CR_VAT_AP = list_acc[i].NAME;
                        this.txt_AccPk_CR_VAT_AP = list_acc[i].CODE;

                    } else if (i == 1) {
                        this.txt_AccPk_DR_AP = list_acc[i].CODE;
                        this.txt_AccCd_DR_AP = list_acc[i].NAME;
                    } else if (i == 2) {
                        this.txt_AccCd_CR_REV_AP = list_acc[i].NAME;
                        this.txt_AccPk_CR_REV_AP = list_acc[i].CODE;
                    }
                }
            } else {
                this.txt_AccPk_DR_AP = "";
                this.txt_AccCd_DR_AP = "";

                this.txt_AccCd_CR_REV_AP = "";
                this.txt_AccPk_CR_REV_AP = "";

                this.txt_AccCd_CR_VAT_AP = "";
                this.txt_AccPk_CR_VAT_AP = "";
            }
        },
        async onChangeTransAR() {

            const dso_acc_list = {
                type: "list",
                selpro: "AC_SEL_ACCOUNT_LIST",
                para: [this.mstData.TAC_ABTRTYPE_PK_AR],
            };
            let list_acc = await this._dsoCall(dso_acc_list, "select", false);

            if (list_acc.length > 0) {
                for (let i = 0; i < list_acc.length; i++) {
                    if (i == 0) {
                        this.txt_AccPk_DR_AR = list_acc[i].CODE;
                        this.txt_AccCd_DR_AR = list_acc[i].NAME;
                    } else if (i == 1) {
                        this.txt_AccCd_CR_VAT_AR = list_acc[i].NAME;
                        this.txt_AccPk_CR_VAT_AR = list_acc[i].CODE;
                    } else if (i == 2) {
                        this.txt_AccCd_CR_REV_AR = list_acc[i].NAME;
                        this.txt_AccPk_CR_REV_AR = list_acc[i].CODE;
                    }
                }
            } else {
                this.txt_AccPk_DR_AR = "";
                this.txt_AccCd_DR_AR = "";

                this.txt_AccCd_CR_REV_AR = "";
                this.txt_AccPk_CR_REV_AR = "";

                this.txt_AccCd_CR_VAT_AR = "";
                this.txt_AccPk_CR_VAT_AR = "";
            }
        },
        onSelectItemInfo(item){
            console.log(item);
            let v_tac_abtrtype_ap = "", tac_abtrtype_ar = "";

            //transTypeListAP.forEach()

            this.transTypeListAP.forEach((e) => {
                if (e.PK == this.mstData.TAC_ABTRTYPE_PK_AP) 
                {
                    v_tac_abtrtype_ap = e.NAME;
                }
            });


            this.transTypeListAR.forEach((e) => {
                if (e.PK == this.mstData.TAC_ABTRTYPE_PK_AR) 
                {
                    tac_abtrtype_ar = e.NAME;
                }
            });



            for ( let i = 0; i < item.length; i++ )
            {
            this.$refs.gridDetailsTab1.addRowStruct({
                COMPANY_CD              : item[i].COMPANY_CD,
                COMPANY_NM              : item[i].COMPANY_NM,
                TCO_COMPANY_PK          : item[i].TCO_COMPANY_PK,
                CUSTOMER_CD             : item[i].CUSTOMER_CD,
                CUSTOMER_NM             : item[i].CUSTOMER_NM,
                TCO_BUSPARTNER_PK       : item[i].TCO_BUSPARTNER_PK,
                TAC_BP_BIZ_KIND_PK      : "",
                TAC_BIZ_KIND_PK         : this.accPK,
                TAX_CODE                : item[i].TAX_CODE,
                KIND_CD                 : this.mstData.KIND_CD,
                KIND_NM                 : this.mstData.KIND_NM,
                KIND_KNM                : this.mstData.KIND_KNM,
                KIND_LNM                : this.mstData.KIND_LNM,
                USE_YN_KIND             : "Y",
                TAC_ABTRTYPE_PK_AP      : this.mstData.TAC_ABTRTYPE_PK_AP,
                TAC_ABTRTYPE_AP         : v_tac_abtrtype_ap,
                TAC_ABTRTYPE_PK_AR      : this.mstData.TAC_ABTRTYPE_PK_AR,
                TAC_ABTRTYPE_AR         : tac_abtrtype_ar

                })
            }
        },
        BuildDynamicHeader() {
            let header = [
            {
                dataField: "ITEM_CODE",
                caption: this.codeLabel,
            },
            {
                dataField: "ITEM_NAME",
                caption: this.nameLabel,
            },
            {
                dataField: "UOM",
                caption: this.$t("uom"),
            },
            {
                dataField: "ITEMGRP_NAME",
                caption: this.$t("item_grp"),
            },
            {
                dataField: "DESCRIPTION",
                caption: this.$t("description"),
            }
            
            ];
            return header;
            
        },
        onSaveTab1Details(){
            this.$refs.gridDetailsTab1.saveData();
        },
        onDeleteTab1Details(){
            console.log("onDeleteTab1Details");
            this.$refs.gridDetailsTab1.deleteRows();
        }

    }
};
</script>



