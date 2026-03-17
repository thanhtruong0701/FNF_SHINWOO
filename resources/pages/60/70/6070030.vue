<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2">
        <v-col cols="4">
            <v-row class="pt-3" no-gutters>
                <v-card>
                    <v-row>
                        <v-col cols="12" class="pl-5 pr-5">
                            <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" @change="onChangeCompany" />
                            <!-- <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_Company"  v-model="sel_Company" @change="onChangeCompany" ></v-select> -->
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="4" class="pl-5 pr-5">
                            <BaseInput :label="$t('asset')" v-model="txt_Asset_NO" @keyPressEnter="On_Click('SEARCH')" />
                        </v-col>
                        <v-col cols="8" class="pl-0 pr-5">
                            <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="4" class="pl-5">
                            <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                            <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="cbo_Status"  v-model="sel_Status" ></v-select> -->
                        </v-col>
                        <v-col cols="5" class="pl-3 ">
                            <BaseSelect :label="$t('asset_type')" v-model="sel_Assettype" :lstData="cbo_Assettype" item-text="NAME" item-value="CODE" />
                            <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('asset_type')" :items="cbo_Assettype"  v-model="sel_Assettype" ></v-select> -->
                        </v-col>
                        <v-col cols="3" class="pl-3 pr-5">
                            <!-- <v-btn icon title   color="cyan darken-1"  :disabled="false"  @click="On_Click('SEARCH')">
                                    <v-icon dark  > mdi-magnify</v-icon>  
                                </v-btn>      -->
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="On_Click('SEARCH')" />
                            </div>
                        </v-col>

                    </v-row>
                    <v-row>
                        <v-col cols="4" class="pl-5">
                            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('date_type')" :items="[{CODE: 1, NAME: $t('service_date')},{CODE:2, NAME: $t('depr_date')},{CODE:3, NAME: $t('invoice_date')}]" v-model="sel_Datetype"></v-select>
                        </v-col>
                        <v-col cols="4" class="pl-3">
                            <BaseDatePicker :label="$t('fr_date')" v-model="dt_sfr" default />
                            <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('fr_date')"  @returnValue="dt_sfr = $event"></date-picker> -->
                        </v-col>
                        <v-col cols="4" class="pl-3">
                            <BaseDatePicker :label="$t('to_date')" v-model="dt_sto" />
                            <!-- <date-picker defaultType="null" :isClearable="true"  :isDisabled="false" :label="$t('to_date')"   @returnValue="dt_sto = $event"></date-picker> -->
                        </v-col>
                    </v-row>
                </v-card>
            </v-row>
            <v-row no-gutters>
                <v-col cols="12" class="pt-2">
                    <DxDataGrid ref="grid_master" :data-source="dxg_gridmaster" :height="limitHeight" @cell-click="On_Change_gridmaster" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" column-resizing-mode="widget" :hoverStateEnabled="true" :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                        <DxColumn data-field="FA_CD" :caption="$t('fa_cd')" width="200"></DxColumn>
                        <DxColumn data-field="FA_NM" :caption="$t('fa_nm')"></DxColumn>
                        <DxEditing mode="cell" start-edit-action="Click" :allow-updating="false" />
                        <DxPaging v-if="dxg_gridmaster.length < 500" :page-size="dxg_gridmaster.length" />
                        <DxScrolling v-else mode="infinite" />
                    </DxDataGrid>
                </v-col>
            </v-row>
        </v-col>
        <v-col cols="8" class="pl-5 pt-3">
            <v-row no-gutters>
                <v-col cols="12">
                    <v-card>
                        <v-row>
                            <v-col cols="4" class="pl-10">
                                <BaseInput :label="$t('tag_id')" v-model="U_DATA.TAG_ID" />
                                <!-- <v-text-field  clearable dense hide-details :label="$t('tag_id')" v-model="U_DATA.TAG_ID"   ></v-text-field>  -->
                            </v-col>
                            <v-col cols="3" class="pl-10">
                                <BaseSelect :label="$t('status')" v-model="U_DATA.FA_STATUS" :lstData="cbo_Status_U" item-text="NAME" item-value="CODE" />
                                <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="cbo_Status_U"  v-model="U_DATA.FA_STATUS" ></v-select> -->
                            </v-col>
                            <v-col cols="3" class="pl-10">
                                <BaseDatePicker :label="$t('unsed_date')" v-model="U_DATA.UNUSED_DT" />
                                <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('unsed_date')" :inputValue="U_DATA.UNUSED_DT"  @returnValue="U_DATA.UNUSED_DT = $event"></date-picker> -->
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="4" class="pl-10">
                                <BaseSelect :label="$t('language')" v-model="sel_Language_U" :lstData="cbo_Language_U" item-text="NAME" item-value="CODE" />
                                <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('language')" :items="cbo_Language_U"  v-model="sel_Language_U" ></v-select> -->
                            </v-col>
                            <v-col cols="3" class="pl-10">
                                <BaseSelect :label="$t('circulars')" v-model="sel_Circulars_U" :lstData="cbo_Circulars_U" item-text="NAME" item-value="CODE" />
                                <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('circulars')" :items="cbo_Circulars_U"  v-model="sel_Circulars_U" ></v-select> -->
                            </v-col>
                            <v-col cols="5" class="pl-0">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="copy" :btn_text="$t('copy')" @onclick="On_Copy('COPY_M')" :disabled="isProcessing" />
                                    <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="OnNew()" />
                                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="SAVE_CRT()" />
                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="On_Click('DELETE_M')" />
                                    <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="false" @onclick="OnPrint()" />
                                </div>
                                <!-- <v-btn icon title="Copy" :color="currentTheme" :disabled="false"  @click="On_Copy('COPY_M')" > 
                                            <v-icon dark >mdi-content-copy</v-icon>
                                        </v-btn>   
                                        <v-btn icon title :color="currentTheme" :disabled="false"  @click="OnNew" > 
                                            <v-icon dark  >mdi-plus-box</v-icon>  
                                        </v-btn> 
                                        <v-btn icon title :color="currentTheme" :disabled="false"  @click="SAVE_CRT" > 
                                            <v-icon dark >mdi-content-save</v-icon>
                                        </v-btn>  
                                        <v-btn icon title color="error" :disabled="false"  @click="On_Click('DELETE_M')"  > 
                                            <v-icon dark >mdi-delete</v-icon>
                                        </v-btn>      
                                        <v-btn icon title color="success" :disabled="false"   > 
                                            <v-icon dark >mdi-file-excel</v-icon>
                                        </v-btn>   
                                         <v-btn icon title color="success" :disabled="false"   > 
                                            <v-icon dark >mdi-file-excel</v-icon>
                                        </v-btn>  -->
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="12" class="pt-3">
                    <v-tabs dark background-color="#4DB6AC" class="mb-2" height="35" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" color="deep-orange darken-4" :show-arrows="$vuetify.breakpoint.xsOnly" v-model="tab_control" @change="On_change_Tab">
                        <v-tab>{{ $t('general_info') }}</v-tab>
                        <v-tab>{{ $t('more_info') }}</v-tab>
                        <v-tab>{{ $t('received_and_disposal_info') }}</v-tab>
                    </v-tabs>
                    <v-tabs-items v-model="tab_control" v-resize="onResize">
                        <v-tab-item>
                            <v-banner single-line transition="slide-y-transition">
                                <v-row no-gutters>
                                    <v-col cols="4" class="pt-3">
                                        <BaseSelect :label="$t('asset_type')" v-model="U_DATA.TCO_COMPANY_PK" :lstData="cbo_COMPANY_U" item-text="TEXT" item-value="PK" @change="onChangeCompany" />
                                        <!-- <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_COMPANY_U"  v-model="U_DATA.TCO_COMPANY_PK" @change="onChangeCompany" ></v-select> -->
                                    </v-col>
                                    <v-col cols="4" class="pt-3">
                                        <BaseSelect :label="$t('biz_place')" v-model="U_DATA.TCO_BUSPLACE_PK" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                                        <!-- <v-select
                                                dense
                                                hide-details
                                                :rules="validationRule.require"
                                                item-value="PK"
                                                item-text="TEXT"
                                                :label="$t('biz_place')"
                                                :items="bizPlaceList"
                                                v-model="U_DATA.TCO_BUSPLACE_PK"
                                            ></v-select> -->
                                    </v-col>
                                    <v-col cols="4" class="pl-3 pt-3">
                                        <!-- <v-text-field dense :readonly="true"  hide-details   :label="$t('group')" v-model="U_DATA.TAC_GFFACODE_NM"  > -->
                                        <BaseInput :label="$t('group')" v-model="U_DATA.TAC_GFFACODE_NM">
                                            <template v-slot:append>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('GROUP')">mdi-window-restore</v-icon>
                                                    </template>
                                                </v-tooltip>
                                            </template>
                                        </BaseInput>
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="8" class="pt-3">
                                        <BaseSelect :label="$t('asset_type')" v-model="U_DATA.INSTRUMENT" :lstData="cbo_ASSET_U" item-text="NAME" item-value="CODE" />
                                        <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('asset_type')" :items="cbo_ASSET_U"  v-model="U_DATA.INSTRUMENT" ></v-select> -->
                                    </v-col>
                                    <v-col cols="4" class="pl-3 pt-3">
                                        <BaseSelect :label="$t('unit')" v-model="U_DATA.UNIT" :lstData="cbo_UNIT_U" item-text="NAME" item-value="CODE" />
                                        <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('unit')" :items="cbo_UNIT_U"  v-model="U_DATA.UNIT" ></v-select> -->
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="6" class="pt-3">
                                        <BaseInput :label="$t('asset_code')" v-model="U_DATA.FA_CD" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('asset_code')" v-model="U_DATA.FA_CD"   ></v-text-field>  -->
                                    </v-col>
                                    <v-col cols="2" class="pl-3 pt-3">
                                        <BaseInput :label="$t('seq')" v-model="U_DATA.SEQ" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('asset_code')" v-model="U_DATA.FA_CD"   ></v-text-field>  -->
                                    </v-col>
                                    <v-col cols="2" class="pl-3 pt-3">
                                        <v-checkbox v-model="chk_Auto" color="blue darken-3" true-value="Y" false-value="N" class='my-0 py-0'>
                                            <template v-slot:label>
                                                <div><strong class="primary--text">{{$t('auto')}}</strong></div>
                                            </template>
                                        </v-checkbox>
                                    </v-col>
                                    <v-col cols="2" class="pl-3 pt-3">
                                        <BaseSelect :label="$t('lenght')" v-model="sel_LEN_U" :lstData="cbo_LEN_U" item-text="NAME" item-value="CODE" />
                                        <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('lenght')" :items="cbo_LEN_U"  v-model="sel_LEN_U" ></v-select> -->
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="12">
                                        <BaseInput :label="$t('asset_name')" v-model="U_DATA.FA_NM" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('asset_name')" v-model="U_DATA.FA_NM"    ></v-text-field>  -->
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="12" class="pt-3">
                                        <BaseInput :label="$t('local_name')" v-model="U_DATA.FA_LNM" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('local_name')" v-model="U_DATA.FA_LNM"     ></v-text-field>  -->
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="12" class="pt-3">
                                        <BaseInput :label="$t('korea_name')" v-model="U_DATA.FA_KNM" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('korea_name')" v-model="U_DATA.FA_KNM"    ></v-text-field>  -->
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="6" class="pt-3">
                                        <BaseSelect :label="$t('kind')" v-model="U_DATA.FA_KIND_CD" :lstData="cbo_KIND_U" item-text="NAME" item-value="CODE" />
                                        <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('kind')" :items="cbo_KIND_U"  v-model="U_DATA.FA_KIND_CD" ></v-select> -->
                                    </v-col>
                                    <v-col cols="6" class="pl-3 pt-3">
                                        <BaseSelect :label="$t('department')" v-model="U_DATA.TCO_ORG_PK" :lstData="cbo_DEPARTMENT_U" item-text="TEXT" item-value="PK" />
                                        <!-- <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('department')" :items="cbo_DEPARTMENT_U"  v-model="U_DATA.TCO_ORG_PK" ></v-select> -->
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="6" class="pt-3">
                                        <!-- <v-text-field dense :readonly="true"  hide-details   :label="$t('charger')" v-model="U_DATA.CHARGER"  
                                            > -->
                                        <BaseInput :label="$t('charger')" v-model="U_DATA.CHARGER">
                                            <template v-slot:append>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('CHARGER')">mdi-window-restore</v-icon>
                                                    </template>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="U_DATA.CHARGER=''">mdi-eraser</v-icon>
                                                    </template>
                                                </v-tooltip>
                                            </template>
                                        </BaseInput>
                                    </v-col>
                                    <v-col cols="6" class="pl-3 pt-3">
                                        <!-- <v-text-field dense :readonly="true"  hide-details   :label="$t('pl_unit')" v-model="U_DATA.PL_NM"  
                                            > -->
                                        <BaseInput :label="$t('pl_unit')" v-model="U_DATA.PL_NM">
                                            <template v-slot:append>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('PL_UNIT')">mdi-window-restore</v-icon>
                                                    </template>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="U_DATA.TAC_ABPL_PK = '', U_DATA.PL_NM = ''">mdi-eraser</v-icon>
                                                    </template>
                                                </v-tooltip>
                                            </template>
                                        </BaseInput>
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="12" class="pt-3">
                                        <BaseInput :label="$t('description')" v-model="U_DATA.REMARK" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('description')" v-model="U_DATA.REMARK"    ></v-text-field>  -->
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="12" class="pt-3 pb-1">
                                        <BaseInput :label="$t('ldescription')" v-model="U_DATA.REMARK2" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('ldescription')" v-model="U_DATA.REMARK2"    ></v-text-field>  -->
                                    </v-col>
                                </v-row>
                            </v-banner>
                            <v-row no-gutters>
                                <v-col cols="9" class="pl-10">
                                </v-col>
                                <v-col cols="3" class="pl-10">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="add_new" :btn_text="$t('addnew')" @onclick="On_New_Tab('TAB1')" :disabled="isProcessing" />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="On_Save_Tab('TAB1')" :disabled="isProcessing" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="On_Delete_Tab('TAB1')" :disabled="isProcessing" />
                                    </div>
                                    <!-- <v-btn icon title :color="currentTheme"        :disabled="false" @click="On_New_Tab('TAB1')"  > 
                                                <v-icon dark  >mdi-plus-box</v-icon>  
                                            </v-btn>  
                                            <v-btn icon title :color="currentTheme"         :disabled="false"  @click="On_Save_Tab('TAB1')" > 
                                                <v-icon dark >mdi-content-save</v-icon>
                                            </v-btn>  
                                            <v-btn icon title color="error"               :disabled="false"   @click="On_Delete_Tab('TAB1')"  > 
                                                <v-icon dark >mdi-delete</v-icon>
                                            </v-btn>     -->
                                </v-col>
                            </v-row>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <DxDataGrid ref="grid_tab1" :data-source="dxg_tab1" :height="limitHeight1" @cell-click="OnClick_TAB1" @row-updated="rowUpdated_tab1" dateSerializationFormat="yyyyMMdd" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" column-resizing-mode="widget" :hoverStateEnabled="true" :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                                        <DxColumn data-field="TR_DATE" data-type="date" :format="curLang.DATE_FORMAT" :caption="$t('tr_date')"></DxColumn>
                                        <DxColumn data-field="VOUCHER_NO" :caption="$t('voucher_no')"></DxColumn>
                                        <DxColumn data-field="FD_TYPE" :caption="$t('fd_type')">
                                            <DxLookup display-expr="NAME" value-expr="CODE" :data-source="LST_FD_TYPE" />
                                        </DxColumn>
                                        <DxColumn data-field="FD_FAMT" :caption="$t('fd_famt')" data-type="number" format="#,###,###.##"></DxColumn>
                                        <DxColumn data-field="FD_AMT" :caption="$t('fd_amt')" data-type="number" format="#,###,###.##"></DxColumn>
                                        <DxColumn data-field="DEPRECIATION_DATE" :caption="$t('depreciation_date')" data-type="date" css-class="cell-align-center" :format="curLang.DATE_FORMAT"></DxColumn>
                                        <DxColumn data-field="FD_DEPR_MM" :caption="$t('fd_depr_mm')" data-type="number"></DxColumn>
                                        <DxColumn data-field="REMARK" :caption="$t('remark')"></DxColumn>
                                        <DxColumn data-field="REMARK2" :caption="$t('remark2')"></DxColumn>
                                        <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                                        <DxKeyboardNavigation :edit-on-key-press="true" />
                                        <DxScrolling mode="infinite" />
                                    </DxDataGrid>

                                </v-col>
                            </v-row>
                        </v-tab-item>
                        <v-tab-item>
                            <v-card v-scroll.self="onScroll" class="overflow-y-auto" :max-height="scroll_height">
                                <v-banner single-line transition="slide-y-transition">
                                    <v-row no-gutters>
                                        <v-col cols="12" class=" pb-1">
                                            <div class="my-2">
                                                <v-btn x-small color="secondary" dark> {{$t('general_ledger_information')}}</v-btn>
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="4">
                                            <!-- <v-text-field dense :readonly="true"  hide-details   :label="$t('asset_acct_code')" v-model="U_DATA.ABAC_NM"  
                                                > -->
                                            <BaseInput :label="$t('asset_acct_code')" v-model="U_DATA.ABAC_NM">
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('ASSET_ACC')">mdi-window-restore</v-icon>
                                                        </template>
                                                    </v-tooltip>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-icon v-on="on" :color="currentTheme" @click="U_DATA.TAC_ABACCTCODE_PK = '', U_DATA.ABAC_NM = ''">mdi-eraser</v-icon>
                                                        </template>
                                                    </v-tooltip>
                                                </template>
                                            </BaseInput>
                                        </v-col>
                                        <v-col cols="4" class="pl-5 ">
                                            <!-- <v-text-field dense :readonly="true"  hide-details   :label="$t('depr_acct_code')" v-model="U_DATA.DEPR_NM"  
                                                > -->
                                            <BaseInput :label="$t('depr_acct_code')" v-model="U_DATA.DEPR_NM">
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('DEPR_ACC')">mdi-window-restore</v-icon>
                                                        </template>
                                                    </v-tooltip>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-icon v-on="on" :color="currentTheme" @click="U_DATA.TAC_ABACCTCODE_PK_DEPR = '', U_DATA.DEPR_NM = ''">mdi-eraser</v-icon>
                                                        </template>
                                                    </v-tooltip>
                                                </template>
                                            </BaseInput>
                                        </v-col>
                                        <v-col cols="4" class="pl-5  ">
                                            <!-- <v-text-field dense :readonly="true"  hide-details   :label="$t('expe_acct_code')" v-model="U_DATA.EXPE_NM"  
                                                > -->
                                            <BaseInput :label="$t('expe_acct_code')" v-model="U_DATA.EXPE_NM">
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('EXPE_ACC')">mdi-window-restore</v-icon>
                                                        </template>
                                                    </v-tooltip>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-icon v-on="on" :color="currentTheme" @click="U_DATA.TAC_ABACCTCODE_PK_EXPE = '', U_DATA.EXPE_NM = ''">mdi-eraser</v-icon>
                                                        </template>
                                                    </v-tooltip>

                                                </template>
                                            </BaseInput>
                                        </v-col>
                                    </v-row>
                                </v-banner>
                                <v-banner single-line transition="slide-y-transition">
                                    <v-row no-gutters>
                                        <v-col cols="12" class=" pb-1">
                                            <div class="my-2">
                                                <v-btn x-small color="secondary" dark> {{$t('depreciation_information')}}</v-btn>
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="3">
                                            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('depr_method')" :items="cbo_DEPR_U" v-model="U_DATA.FA_DEPR_METH"></v-select>
                                        </v-col>
                                        <v-col cols="3" class="pl-5">
                                            <BaseInput :label="$t('depr_rate')" v-model="U_DATA.FA_DEPR_RATE" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details     :label="$t('depr_rate')" v-model="U_DATA.FA_DEPR_RATE"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class="pl-5">
                                            <BaseDatePicker :label="$t('service_date')" v-model="U_DATA.FA_USE_DATE" />
                                            <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('service_date')"     :inputValue="U_DATA.FA_USE_DATE"   @returnValue="U_DATA.FA_USE_DATE = $event"></date-picker> -->
                                        </v-col>
                                        <v-col cols="3" class="pl-5">
                                            <BaseDatePicker :label="$t('depr_date')" v-model="U_DATA.FA_DEPR_DATE" @keyPressEnter="DailyDepr" @change="DailyDepr" />
                                            <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('depr_date')"    :inputValue="U_DATA.FA_DEPR_DATE"  @keypress.enter="DailyDepr" @change="DailyDepr"  @returnValue="U_DATA.FA_DEPR_DATE = $event"></date-picker> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="1" class="pt-6">
                                            {{$t('estimate_life')}}
                                        </v-col>
                                        <v-col cols="1" class="pt-3 pl-5">
                                            <BaseInput :label="$t('year(s)')" v-model="U_DATA.FA_DEPR_YYYY" @keyPressEnter="OnchangeYear" @change="OnchangeYear" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details     :label="$t('year(s)')" v-model="U_DATA.FA_DEPR_YYYY"  @keypress.enter="OnchangeYear"  @change="OnchangeYear">  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="1" class="pt-3 pl-3">
                                            <BaseInput :label="$t('month(s)')" v-model="U_DATA.FA_DEPR_YY" @keyPressEnter="OnchangeMonth" @change="OnchangeMonth" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details     :label="$t('month(s)')" v-model="U_DATA.FA_DEPR_YY"  @keypress.enter="OnchangeMonth" @change="OnchangeMonth" >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="2" class="pt-3 pl-5">
                                            <BaseInput :label="$t('months(s)')" v-model="U_DATA.FA_DEPR_MM" @keyPressEnter="OnchangeMonth" @change="OnchangeMonth" />
                                            <!-- <v-text-field dense :readonly="true"  hide-details     :label="$t('months(s)')" v-model="U_DATA.FA_DEPR_MM"  @keypress.enter="OnchangeMonth" @change="OnchangeMonth">  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="1" class="pt-3 pl-3">
                                            <BaseInput :label="$t('day(s)')" v-model="U_DATA.DAY_DEPR" />
                                            <!-- <v-text-field dense :readonly="true"  hide-details     :label="$t('day(s)')" v-model="U_DATA.DAY_DEPR"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class="pt-3 pl-5">
                                            <BaseInput :label="$t('remain_day(s)')" v-model="U_DATA.DAY_REMAIN" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details     :label="$t('remain_day(s)')" v-model="U_DATA.DAY_REMAIN"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class="pt-3 pl-5">
                                            <BaseDatePicker :label="$t('org_date')" v-model="U_DATA.FA_DEPR_DATE_ORG" />
                                            <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('org_date')" :inputValue="U_DATA.FA_DEPR_DATE_ORG"  @returnValue="U_DATA.FA_DEPR_DATE_ORG = $event"></date-picker> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="3" class="pt-3">
                                            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('currency')" :items="cbo_CCY_U" v-model="U_DATA.CCY"></v-select>
                                        </v-col>
                                        <v-col cols="1" class="pt-6 pl-5">
                                            {{$t('ex_rate')}}
                                        </v-col>
                                        <v-col cols="1" class="pt-3 pl-2">
                                            <BaseInput v-model="U_DATA.TR_RATE" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details      v-model="U_DATA.TR_RATE"  >  </v-text-field>  -->
                                        </v-col>
                                        <v-col cols="1" class="pt-3 pl-3">
                                            <BaseInput v-model="U_DATA.BK_RATE" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details      v-model="U_DATA.BK_RATE"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class="pt-3 pl-5">
                                            <BaseInput :label="$t('book_rate')" v-model="U_DATA.BOOK_RATE" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details       :label="$t('book_rate')" v-model="U_DATA.BOOK_RATE"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class="pt-3 pl-5">
                                            <BaseDatePicker :label="$t('depreciated_(end_date)')" v-model="U_DATA.DEPRECIATED_ENDDATE" />
                                            <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('depreciated_(end_date)')" :inputValue="U_DATA.DEPRECIATED_ENDDATE"  @returnValue="U_DATA.DEPRECIATED_ENDDATE = $event"></date-picker> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="1" class="pt-3">
                                            {{$t('original_cost')}}
                                        </v-col>
                                        <v-col cols="4" class=" pl-10">
                                            <BaseInput v-model="U_DATA.FA_FCOST" @keyPressEnter="UpdateCost" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details reverse v-model="U_DATA.FA_FCOST"  @keypress.enter="UpdateCost">  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="4" class=" pl-3">
                                            <BaseInput v-model="U_DATA.FA_COST" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details reverse v-model="U_DATA.FA_COST"  >  </v-text-field> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="1" class="pt-3">
                                            {{$t('begin_depr')}}
                                        </v-col>
                                        <v-col cols="4" class=" pl-10">
                                            <BaseInput v-model="U_DATA.FA_BEGIN_DEPR_FAMT" @keyPressEnter="UpdateBeginDepr" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details   reverse  v-model="U_DATA.FA_BEGIN_DEPR_FAMT"  @keypress.enter="UpdateBeginDepr" >  </v-text-field>  -->
                                        </v-col>
                                        <v-col cols="4" class=" pl-3">
                                            <BaseInput v-model="U_DATA.FA_BEGIN_DEPR_AMT" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details   reverse   v-model="U_DATA.FA_BEGIN_DEPR_AMT"  >  </v-text-field> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="1" class="pt-3">
                                            {{$t('monthly_depr')}}
                                        </v-col>
                                        <v-col cols="4" class=" pl-10">
                                            <BaseInput v-model="U_DATA.FA_DEPR_FAMT" @keyPressEnter="Set_ALLOCATE" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  reverse   v-model="U_DATA.FA_DEPR_FAMT" @keypress.enter="Set_ALLOCATE"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="4" class=" pl-3">
                                            <BaseInput v-model="U_DATA.FA_DEPR_AMT" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  reverse    v-model="U_DATA.FA_DEPR_AMT"  >  </v-text-field> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="1" class="pt-3">
                                            {{$t('daily_depr')}}
                                        </v-col>
                                        <v-col cols="4" class=" pl-10">
                                            <BaseInput v-model="U_DATA.DEPR_FAMT_DD" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  reverse   v-model="U_DATA.DEPR_FAMT_DD"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="4" class=" pl-3">
                                            <BaseInput v-model="U_DATA.DEPR_AMT_DD" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  reverse    v-model="U_DATA.DEPR_AMT_DD"  >  </v-text-field> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="1" class="pt-3">
                                            {{$t('accum_depr')}}
                                        </v-col>
                                        <v-col cols="4" class=" pl-10">
                                            <BaseInput v-model="U_DATA.FD_DFAMT" @keyPressEnter="OnchangeAccDept" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  reverse   v-model="U_DATA.FD_DFAMT" @keypress.enter="OnchangeAccDept" >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="4" class=" pl-3">
                                            <BaseInput v-model="U_DATA.FD_DAMT" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details   reverse   v-model="U_DATA.FD_DAMT"  >  </v-text-field> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="1" class="pt-3">
                                            {{$t('remain_amt')}}
                                        </v-col>
                                        <v-col cols="4" class=" pl-10">
                                            <BaseInput v-model="U_DATA.REMAIN_FAMT" showClearable number />
                                            <!-- <v-text-field dense :readonly="true"  hide-details  reverse   v-model="U_DATA.REMAIN_FAMT"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="4" class=" pl-3">
                                            <BaseInput v-model="U_DATA.REMAIN_AMT" showClearable number />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  reverse    v-model="U_DATA.REMAIN_AMT"  >  </v-text-field> -->
                                        </v-col>
                                    </v-row>
                                </v-banner>
                                <v-banner single-line transition="slide-y-transition">
                                    <v-row no-gutters>
                                        <v-col cols="2" class=" pb-1">
                                            <div class="my-2">
                                                <v-btn x-small color="secondary" dark> {{$t('expense_allocate')}}</v-btn>
                                            </div>
                                        </v-col>
                                        <v-col cols="1" class=" pt-5">
                                            {{$t('month')}}
                                        </v-col>
                                        <v-col cols="2" class="pl-1 pt-3">
                                            <date-control type='months' @returnValue="dt_month = $event"></date-control>
                                        </v-col>
                                        <v-col cols="3" class="pl-5 pt-3">
                                            <BaseSelect :label="$t('type')" v-model="sel_TYPE_U" :lstData="cbo_TYPE_U" item-text="NAME" item-value="CODE" />
                                            <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('type')" :items="cbo_TYPE_U"  v-model="sel_TYPE_U" ></v-select> -->
                                        </v-col>
                                        <v-col cols="4" class="pl-10">
                                            <div class="d-flex justify-end">
                                                <BaseButton icon_type="copy" :btn_text="$t('copy')" @onclick="On_Copy('COPY_TAB2')" :disabled="isProcessing" />
                                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="DLG_POP('TAB2')" />
                                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="On_Save_Tab('TAB2')" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="On_Delete_Tab('TAB2')" />
                                            </div>
                                            <!-- <v-btn icon title :color="currentTheme"         :disabled="false"  @click="On_Copy('COPY_TAB2')" > 
                                                    <v-icon dark >mdi-content-copy</v-icon>
                                                </v-btn>  
                                                <v-btn icon title :color="currentTheme"        :disabled="false"  @click="DLG_POP('TAB2')" > 
                                                    <v-icon dark  >mdi-plus-box</v-icon>  
                                                </v-btn> 
                                                <v-btn icon title :color="currentTheme"         :disabled="false"  @click="On_Save_Tab('TAB2')" > 
                                                <v-icon dark >mdi-content-save</v-icon>
                                                </v-btn>  
                                                <v-btn icon title color="error"               :disabled="false"   @click="On_Delete_Tab('TAB2')"  > 
                                                    <v-icon dark >mdi-delete</v-icon>
                                                </v-btn>     -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" class=" pt-1">
                                            <DxDataGrid ref="grid_tab2" :data-source="dxg_tab2" :height="limitHeight2" @cell-click="OnClick_TAB2" @cellDblClick="On_DB_TAB2" @row-updated="rowUpdated_tab2" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" column-resizing-mode="widget" :hoverStateEnabled="true" :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                                                <DxColumn data-field="PL_CD" :caption="$t('pl_cd')" :allow-editing="false"></DxColumn>
                                                <DxColumn data-field="PL_NM" :caption="$t('pl_nm')" :allow-editing="false"></DxColumn>
                                                <DxColumn data-field="AC_CD" :caption="$t('ac_cd')" :allow-editing="false"></DxColumn>
                                                <DxColumn data-field="AC_NM" :caption="$t('ac_nm')" :allow-editing="false"></DxColumn>
                                                <DxColumn data-field="RATIO" :caption="$t('ratio')" data-type="number" format="#,###,###.##" :allow-editing="true"></DxColumn>
                                                <DxColumn data-field="TARGET" :caption="$t('target')" data-type="number" format="#,###,###.##" :allow-editing="true"></DxColumn>
                                                <DxColumn data-field="FA_DEPR_AMT" :caption="$t('fa_depr_amt')" data-type="number" format="#,###,###.##" :allow-editing="true"></DxColumn>
                                                <DxColumn data-field="FA_DEPR_FAMT" :caption="$t('fa_depr_famt')" data-type="number" format="#,###,###.##" :allow-editing="true"></DxColumn>
                                                <DxColumn data-field="REMARK" :caption="$t('remark')" :allow-editing="true"></DxColumn>
                                                <DxColumn data-field="REMARK2" :caption="$t('remark2')" :allow-editing="true"></DxColumn>
                                                <DxColumn data-field="DEPR_FAMT_DD" :caption="$t('depr_famt_dd')" data-type="number" format="#,###,###.##" :allow-editing="false"></DxColumn>
                                                <DxColumn data-field="DEPR_AMT_DD" :caption="$t('depr_amt_dd')" data-type="number" format="#,###,###.##" :allow-editing="false"></DxColumn>

                                                <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                                                <DxKeyboardNavigation :edit-on-key-press="true" />
                                                <DxPaging v-if="dxg_tab2.length < 500" :page-size="dxg_tab2.length" />
                                                <DxScrolling v-else mode="infinite" />
                                            </DxDataGrid>
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" class="pt-1">
                                            <v-app-bar color="primary" dense dark>
                                                <v-row>
                                                    <v-col cols="3" class="pt-3  pb-1">
                                                        <BaseInput :label="$t('ratio(%)')" v-model="txt_ratio" number />
                                                        <!-- <v-text-field class="text-right"  dense :readonly="true"    hide-details :label="$t('ratio(%)')"   v-model="txt_ratio"  >  </v-text-field> -->
                                                    </v-col>
                                                    <v-col cols="3" class="pt-3 pl-5 pb-1">
                                                        <BaseInput :label="$t('target')" v-model="txt_targer" number />
                                                        <!-- <v-text-field class="text-right" dense :readonly="true"    hide-details :label="$t('target')"   v-model="txt_targer"  >  </v-text-field> -->
                                                    </v-col>
                                                    <v-col cols="3" class="pt-3 pl-5 pb-1">
                                                        <BaseInput :label="$t('depr_amt_tr')" v-model="txt_depr_tramt" number />
                                                        <!-- <v-text-field class="text-right" dense :readonly="true"    hide-details :label="$t('depr_amt_tr')"  v-model="txt_depr_tramt"  >  </v-text-field> -->
                                                    </v-col>
                                                    <v-col cols="3" class="pt-3 pl-5 pb-1">
                                                        <BaseInput :label="$t('depr_amt_bk')" v-model="txt_depr_bkamt" number />
                                                        <!-- <v-text-field class="text-right" dense :readonly="true"    hide-details :label="$t('depr_amt_bk')"  v-model="txt_depr_bkamt"  >  </v-text-field> -->
                                                    </v-col>
                                                </v-row>
                                            </v-app-bar>
                                        </v-col>
                                    </v-row>
                                </v-banner>
                                <v-banner single-line transition="slide-y-transition">
                                    <v-row no-gutters>
                                        <v-col cols="2" class=" pb-1">
                                            <div class="my-2">
                                                <v-btn x-small color="secondary" dark> {{$t('purchase_infomation')}}</v-btn>
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="1" class=" pt-3">
                                            {{$t('prod_year')}}
                                        </v-col>
                                        <v-col cols="2" class="pl-1">
                                            <date-control type='years' :value="U_DATA.MADE_YEAR" @returnValue="U_DATA.MADE_YEAR = $event"></date-control>
                                        </v-col>
                                        <v-col cols="2" class="pl-10 pt-2">
                                            <BaseDatePicker :label="$t('invoice_date')" v-model="U_DATA.INV_DATE" />
                                            <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('invoice date')"  :inputValue="U_DATA.INV_DATE" @returnValue="U_DATA.INV_DATE = $event"></date-picker> -->
                                        </v-col>
                                        <v-col cols="2" class="pl-10 pt-2">
                                            <BaseInput :label="$t('invoice_no')" v-model="U_DATA.INV_NO" />
                                            <!-- <v-text-field  clearable dense hide-details :label="$t('invoice_no')" v-model="U_DATA.INV_NO"   ></v-text-field>  -->
                                        </v-col>
                                        <v-col cols="2" class="pl-10 pt-2">
                                            <BaseInput :label="$t('serial_no')" v-model="U_DATA.SERIAL_NO" />
                                            <!-- <v-text-field  clearable dense hide-details :label="$t('serial_no')" v-model="U_DATA.SERIAL_NO"   ></v-text-field>  -->
                                        </v-col>
                                        <v-col cols="2" class="pl-10 pt-2">
                                            <BaseInput :label="$t('voucher_no')" v-model="U_DATA.VOUCHER_NO" />
                                            <!-- <v-text-field  clearable dense hide-details :label="$t('voucher_no')" v-model="U_DATA.VOUCHER_NO"   ></v-text-field>  -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="3" class=" pt-3 ">
                                            <BaseInput :label="$t('price')" v-model="U_DATA.UNIT_PRICE" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('price')"    v-model="U_DATA.UNIT_PRICE"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class=" pt-3 pl-5">
                                            <BaseInput :label="$t('amount')" v-model="U_DATA.FA_BUY_AMT" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('amount')"    v-model="U_DATA.FA_BUY_AMT"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class=" pt-3 pl-5">
                                            <BaseInput :label="$t('origin')" v-model="U_DATA.ORIGIN">
                                                <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('origin')"  v-model="U_DATA.ORIGIN"  > -->
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('ORIGIN')">mdi-window-restore</v-icon>
                                                        </template>
                                                    </v-tooltip>
                                                </template>
                                            </BaseInput>
                                        </v-col>
                                        <v-col cols="3" class=" pt-3 pl-5">
                                            <BaseInput :label="$t('quantity')" v-model="U_DATA.FA_QTY" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('quantity')"    v-model="U_DATA.FA_QTY"  >  </v-text-field> -->
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="3" class=" pt-3 ">
                                            <BaseInput :label="$t('capacity')" v-model="U_DATA.CAPACITY" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('capacity')" v-model="U_DATA.CAPACITY"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class=" pt-3 pl-5">
                                            <BaseInput :label="$t('engine_no')" v-model="U_DATA.ENGINE" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('engine_no')"  v-model="U_DATA.ENGINE"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class=" pt-3 pl-5">
                                            <BaseInput :label="$t('model')" v-model="U_DATA.MODEL" />
                                            <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('model')"  v-model="U_DATA.MODEL"  >  </v-text-field> -->
                                        </v-col>
                                        <v-col cols="3" class=" pt-3 pl-5">
                                            <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('supplier')"  v-model="U_DATA.SUPPLIER_NM"  >  -->
                                            <BaseInput :label="$t('supplier')" v-model="U_DATA.SUPPLIER_NM">
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                                        </template>
                                                    </v-tooltip>
                                                </template>
                                            </BaseInput>
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" class=" pt-3 pb-1">
                                            <!-- <v-text-field dense :readonly="false"  hide-details  :label="$t('manufacturer')"  v-model="U_DATA.MANUFACTURER"  >  </v-text-field> -->
                                            <BaseInput number :label="$t('manufacturer')" v-model="U_DATA.MANUFACTURER" />
                                        </v-col>
                                    </v-row>
                                </v-banner>
                            </v-card>
                        </v-tab-item>
                        <v-tab-item>
                            <v-banner single-line transition="slide-y-transition">
                                <v-row>
                                    <v-col cols="4" class="pl-10">
                                        <BaseDatePicker :label="$t('date_of_issuing_card')" v-model="U_DATA.CARD_DT" />
                                        <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('date_of_issuing_card')"  :inputValue="U_DATA.CARD_DT"  @returnValue="U_DATA.CARD_DT = $event"></date-picker> -->
                                    </v-col>
                                    <v-col cols="8" class="pl-10">
                                        <BaseInput number :label="$t('chief_account')" v-model="U_DATA.CHIEF_ACC" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('chief_account')" v-model="U_DATA.CHIEF_ACC"   ></v-text-field>  -->
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="4" class="pl-10">
                                        <BaseDatePicker :label="$t('date_of_delivery_and_receiving')" v-model="U_DATA.DELIVERY_DT" />
                                        <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('date_of_delivery_and_receiving')" :inputValue="U_DATA.DELIVERY_DT"   @returnValue="U_DATA.DELIVERY_DT = $event"></date-picker> -->
                                    </v-col>
                                    <v-col cols="8" class="pl-10">
                                        <BaseDatePicker :label="$t('minutes_of_delivery_and_receiving_no')" v-model="U_DATA.DELIVERY_NO" />
                                        <!-- <v-text-field  clearable dense hide-details :label="$t('minutes_of_delivery_and_receiving_no')" v-model="U_DATA.DELIVERY_NO"   ></v-text-field>  -->
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="4" class="pl-10">
                                        <BaseDatePicker :label="$t('date_ceased_using_fixed_asset')" v-model="U_DATA.CEASED_DT" />
                                        <!-- <date-picker  :isClearable="true"  :isDisabled="false" :label="$t('date_ceased_using_fixed_asset')"  :inputValue="U_DATA.CEASED_DT"  @returnValue="U_DATA.CEASED_DT = $event"></date-picker> -->
                                    </v-col>
                                    <v-col cols="8" class="pl-10">
                                        <v-textarea v-model="U_DATA.REASON4NOTUSING" :label="$t('reason_for_not_using')" rows="3" clearable dense hide-details />
                                    </v-col>
                                </v-row>
                            </v-banner>
                        </v-tab-item>
                    </v-tabs-items>
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <alert-dialog ref="alertDialog"></alert-dialog>
    <dynamic-dialog ref="dlg_pop" :companyPK="U_DATA.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="U_DATA.TCO_COMPANY_PK" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import NumberControl from '@/components/control/NumberControl.vue';
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        PartnerDialog,
        ConfirmDialog,
        AlertDialog,
        DatePicker,
        DateControl,
        NumberControl,
        DynamicDialog,
        AccountDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            cbo_Company: [],
            sel_Company: "",
            txt_Asset_NO: "",
            cbo_Status: [],
            sel_Status: "",
            cbo_Assettype: [],
            sel_Assettype: "",
            sel_Datetype: 1,
            dt_sto: "",
            dt_sfr: "",
            dxg_gridmaster: [],

            txt_Tagid: "",
            cbo_Status_U: [],
            sel_Status_U: "",
            dt_unsed: "",
            cbo_Language_U: [],
            sel_Language_U: "",
            cbo_Circulars_U: [],
            sel_Circulars_U: "",
            tab_control: 0,
            scrollInvoked: 0,

            txt_Bookccy: "",
            cbo_COMPANY_U: [],
            sel_COMPANY_U: "",
            cbo_UNIT_U: [],
            sel_UNIT_U: "",
            cbo_LEN_U: [],
            sel_LEN_U: "",
            cbo_KIND_U: [],
            sel_KIND_U: "",
            cbo_DEPARTMENT_U: [],
            sel_DEPARTMENT_U: "",
            cbo_ASSET_U: [],
            sel_ASSET_U: "",
            cbo_DEPR_U: [],
            sel_DEPR_U: "",
            cbo_CCY_U: [],
            sel_CCY_U: "",
            dxg_tab1: [],
            cbo_TYPE_U: [],
            sel_TYPE_U: "",
            dxg_tab2: [],

            U_PARAM: ["_rowstatus", "PK", "TCO_COMPANY_PK", "FA_CD", "UNIT", "FA_NM", "FA_LNM", "FA_KNM", "FA_KIND_CD", "FA_QTY", "CCY", "TR_RATE", "BK_RATE", "TCO_ORG_PK", "CHARGER",
                "TAC_ABPL_PK", "PL_NM", "FA_STATUS", "REMARK", "REMARK2", "TAC_ABACCTCODE_PK", "ABAC_NM", "TAC_ABACCTCODE_PK_DEPR", "DEPR_NM", "TAC_ABACCTCODE_PK_EXPE",
                "EXPE_NM", "FA_DEPR_METH", "FA_DEPR_RATE", "FA_USE_DATE", "FA_DEPR_DATE", "FA_FCOST", "FA_COST", "FA_BEGIN_DEPR_FAMT", "FA_BEGIN_DEPR_AMT", "MADE_YEAR",
                "FA_DEPR_MM", "FA_DEPR_FAMT", "FA_DEPR_AMT", "FD_DFAMT", "FD_DAMT", "REMAIN_FAMT", "REMAIN_AMT", "TAC_PHOTO_PK", "ORIGIN", "SERIAL_NO", "INV_DATE", "INV_NO",
                "CAPACITY", "ENGINE", "FA_DEPR_YYYY", "FA_DEPR_YY", "VOUCHER_NO", "TAG_ID", "UNUSED_DT", "UNIT_PRICE", "FA_BUY_AMT", "CARD_DT", "CHIEF_ACC", "DELIVERY_DT",
                "DELIVERY_NO", "CEASED_DT", "REASON4NOTUSING", "TAC_GFFACODE_PK", "TAC_GFFACODE_NM", "DAY_DEPR", "DEPR_FAMT_DD", "DEPR_AMT_DD", "SEQ", "MODEL", "SUPPLIER_NM",
                "SUPPLIER_PK", "MANUFACTURER", "DAY_REMAIN", "DEPRECIATED_ENDDATE", "BOOK_RATE", "INSTRUMENT", "FA_DEPR_DATE_ORG", "TCO_BUSPLACE_PK"
            ],
            U_DATA: null,
            chk_Auto: "Y",
            txt_depr_bkamt: 0,
            txt_depr_tramt: 0,
            txt_targer: 0,
            txt_ratio: 0,
            dt_month: "",
            LST_FD_TYPE: [],
            sel_row_tab1_d: -1,
            sel_row_tab2_d: -1,

            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg: "",

            TRANS_RATE: 1,
            BOOKS_RATE: 1,

            BODY_INIT: 0,

            bizPlaceList: [],
            lstBizPlace: ""

        }),
    /*############### created #######################*/
    async created() {
        this.U_DATA = this._initArray(this.U_PARAM);
        await this.getCompanyList();

        //this.U_DATA.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
    },
    /*############### watch ######################*/
    watch: {
        async "U_DATA.FA_STATUS"(val) {
            if (val) {
                if (val == 'A') {
                    this.U_DATA.UNUSED_DT = "";
                } else {
                    this.U_DATA.UNUSED_DT = this._CurrentDate("");
                }
            }
        },
        async "U_DATA.FA_USE_DATE"(val) {
            if (val) {
                this.GET_BOOK_RATE(val, this.txt_Bookccy);
                this.U_DATA.BOOK_RATE = this.BOOKS_RATE;
            }
        },
        async "U_DATA.CCY"(val) {
            if (val) {
                var p_date = (this.U_DATA.INV_DATE == '' || this.U_DATA.INV_DATE == null || this.U_DATA.INV_DATE == 'null') ? this.U_DATA.FA_USE_DATE : this.U_DATA.INV_DATE;
                this.GET_EX_RATE(p_date, val);
                this.GET_BOOK_RATE(p_date, this.txt_Bookccy);

                this.U_DATA.TR_RATE = this.TRANS_RATE;
                this.U_DATA.BK_RATE = this.BOOKS_RATE;
                this.UpdateCost();
            }
        },
        async "U_DATA.INV_DATE"(val) {
            if (val) {
                this.GET_EX_RATE(val, this.U_DATA.CCY);
                this.GET_BOOK_RATE(val, this.txt_Bookccy);

                this.U_DATA.TR_RATE = this.TRANS_RATE;
                this.U_DATA.BK_RATE = this.BOOKS_RATE;
            }
        },
        async "U_DATA.UNIT_PRICE"(val) {
            if (val) {
                var qty = Number(this.U_DATA.FA_QTY);
                this.U_DATA.FA_BUY_AMT = qty * Number(val);
            }
        },
        async "U_DATA.FA_QTY"(val) {
            if (val) {
                var price = Number(this.U_DATA.UNIT_PRICE);
                this.U_DATA.FA_BUY_AMT = price * Number(val);
            }
        },
        dt_month(val) {
            this.DXG_GridData("TAB2");
        },
        sel_Company(val) {
            if (val) {
                this.sel_COMPANY_U = val;
                this.getCommonCode("STATUS");
                this.getCommonCode("ASSET_TYPE");
                this.getCommonCode("LANG");
                this.getCommonCode("CIRCULARS");
                this.getCommonCode("UNIT");
                this.getCommonCode("LEN");
                this.getCommonCode("KIND");
                this.getCommonCode("DEPARTMENT");
                this.getCommonCode("DEPR_METHOD");
                this.getCommonCode("CURRENCY");
                this.getCommonCode("TYPE");
                this.getCommonCode("CCY");
                this.getCommonCode("FD_TYPE");

                this.sel_Datetype = 1;
            }
        },
        BODY_INIT(val) {
            if (val == 1) {
                this.BODY_INIT = 0;
                setTimeout(() => {
                    this.OnNew();
                }, 200);
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return (this.windowHeight - 340)
        },
        limitHeight1() {
            return (this.windowHeight - 765)
        },
        limitHeight2() {
            return (this.windowHeight - 850)
        },
        scroll_height() {
            return (this.windowHeight - 285)
        }

    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },

    /*############### methods #######################*/
    methods: {
        onScroll() {
            this.scrollInvoked++;
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
                this.cbo_COMPANY_U = result;
                this.U_DATA.TCO_COMPANY_PK = this.cbo_COMPANY_U[0].PK;
                this.sel_Company = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.cbo_COMPANY_U = [];
                this.sel_Company = "";
            }

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V3',
                para: [this.U_DATA.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            console.log("TCO_BUSPLACE_PK 1", this.U_DATA.TCO_BUSPLACE_PK);
            console.log(this.bizPlaceList);
            if (this.bizPlaceList.length > 0) {
                console.log("TCO_BUSPLACE_PK 2", this.U_DATA.TCO_BUSPLACE_PK);
                this.lstBizPlace = this.bizPlaceList[0].PK;
                this.U_DATA.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
            }
        },
        async getCommonCode(obj) {
            var Param = [];
            switch (obj) {
                case "STATUS":
                    this.Param = "ACDF0070";
                    break;
                case "ASSET_TYPE":
                    this.Param = "GFQC0025";
                    break;
                case "LANG":
                    this.Param = "COAB0070";
                    break;
                case "CIRCULARS":
                    this.Param = "AC150001";
                    break;
                case "UNIT":
                    this.Param = "ACDF0050";
                    break;
                case "LEN":
                    this.Param = "EACBK012";
                    break;
                case "KIND":
                    this.Param = "ACDF0010";
                    break;
                case "DEPARTMENT":
                    this.Param = this.sel_Company;
                    break;
                case "DEPR_METHOD":
                    this.Param = "ACDF0060";
                    break;
                case "CURRENCY":
                    this.Param = "ACAB0110";
                    break;
                case "TYPE":
                    this.Param = "ACBG0206";
                    break;
                case "CCY":
                    this.Param = "ACBG0040";
                    break;
                case "FD_TYPE":
                    this.Param = "GFGF001";
                    break;
            }
            const result = (obj == "DEPARTMENT") ? await this._getOrg(this.Param) : await this._getCommonCode(this.Param, this.sel_Company);
            //console.log(result)
            if (result.length > 0) {
                switch (obj) {
                    case "STATUS":
                        this.cbo_Status = result;
                        this.sel_Status = result[0].CODE;
                        this.cbo_Status_U = result;
                        this.sel_Status_U = result[0].CODE;
                        break;
                    case "ASSET_TYPE":
                        this.cbo_Assettype = result;
                        this.sel_Assettype = result[0].CODE;
                        this.cbo_ASSET_U = result;
                        this.sel_ASSET_U = result[0].CODE;
                        break;
                    case "LANG":
                        this.cbo_Language_U = result;
                        this.sel_Language_U = result[0].CODE;
                        break;
                    case "CIRCULARS":
                        this.cbo_Circulars_U = result;
                        this.sel_Circulars_U = result[0].CODE;
                        break;
                    case "UNIT":
                        this.cbo_UNIT_U = result;
                        this.sel_UNIT_U = result[0].CODE;
                        break;
                    case "LEN":
                        this.cbo_LEN_U = result;
                        this.sel_LEN_U = result[0].CODE;
                        break;
                    case "KIND":
                        this.cbo_KIND_U = result;
                        this.sel_KIND_U = result[0].CODE;
                        break;
                    case "DEPARTMENT":
                        this.cbo_DEPARTMENT_U = result;
                        this.sel_DEPARTMENT_U = result[0].PK;
                        break;
                    case "DEPR_METHOD":
                        this.cbo_DEPR_U = result;
                        this.sel_DEPR_U = result[0].CODE;
                        break;
                    case "CURRENCY":
                        this.cbo_CCY_U = result;
                        this.sel_CCY_U = result[0].CODE;
                        break;
                    case "TYPE":
                        this.cbo_TYPE_U = result;
                        this.sel_TYPE_U = result[0].CODE;
                        break;
                    case "CCY":
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y') {
                                this.txt_Bookccy = result[i].CODE;
                            }
                        }
                        break;
                    case "FD_TYPE":
                        this.LST_FD_TYPE = result;
                        this.BODY_INIT = 1;
                        break;
                }
            }
        },
        rowUpdated_tab1(e) {
            if (!e.cancel) {
                if (e.data._rowstatus !== "I") {
                    e.data._rowstatus = 'U'
                }
            }
        },
        OnClick_TAB1(e) {
            this.sel_row_tab1_d = e.rowIndex;
        },
        rowUpdated_tab2(e) {

            if (!e.cancel) {
                if (e.data._rowstatus !== "I") {
                    e.data._rowstatus = 'U';
                }
                this.Set_ALLOCATE();
            }
        },
        Set_ALLOCATE() {
            if (this.sel_TYPE_U == "1") {
                var amt_tr = 0;
                var amt_bk = 0;
                var ratio = 0;
                for (var j = 0; j < this.dxg_tab2.length; j++) {
                    var ratio = Number(this.dxg_tab2[j].RATIO);
                    if (Number(ratio) > 0) {
                        amt_tr = Math.round(Number(ratio) * Number(this.U_DATA.FA_DEPR_FAMT) / 100, 0);
                        amt_bk = Math.round(Number(ratio) * Number(this.U_DATA.FA_DEPR_AMT) / 100, 0);
                    }
                    this.dxg_tab2[j].FA_DEPR_FAMT = amt_tr;
                    this.dxg_tab2[j].FA_DEPR_AMT = amt_bk;
                    this.dxg_tab2[j]._rowstatus = (this.dxg_tab2[j].PK > 0) ? 'U' : 'I';
                    //console.log(this.dxg_tab2[j])
                }

            }
            if (this.sel_TYPE_U == "2") {
                var r_value = 0;
                for (var j = 1; j < this.dxg_tab2.length; j++) {
                    r_value = r_value + Number(this.dxg_tab2[j].TARGET);
                }
                var amt_tr = 0;
                var amt_bk = 0;
                var total_taget = 0;
                total_taget = r_value;
                var target = 0,
                    ratio = 0;
                for (var i = 1; i < this.dxg_tab2.length; i++) {
                    ratio = 0;
                    amt_tr = 0;
                    amt_bk = 0;
                    target = this.dxg_tab2[j].TARGET;
                    if (Number(target) > 0) {
                        ratio = target / total_taget * 100;
                        amt_tr = Math.round(Number(ratio) * Number(this.U_DATA.FA_DEPR_FAMT) / 100, 0);
                        amt_bk = Math.round(Number(ratio) * Number(this.U_DATA.FA_DEPR_AMT) / 100, 0);
                    }
                    this.dxg_tab2[i].RATIO = ratio;
                    this.dxg_tab2[i].FA_DEPR_FAMT = amt_tr;
                    this.dxg_tab2[i].FA_DEPR_AMT = amt_bk;
                    this.dxg_tab2[i]._rowstatus = (this.dxg_tab2[i].PK > 0) ? 'U' : 'I';
                }
            }
            this.$refs.grid_tab2.instance.refresh();
            this.On_Total_Tab2();
        },
        On_Total_Tab2() {
            var r_ratio = 0,
                r_targer = 0,
                r_depr_bkamt = 0,
                r_depr_tramt = 0;
            for (var j = 0; j < this.dxg_tab2.length; j++) {
                r_ratio += Number(this.dxg_tab2[j].RATIO);
                r_targer += Number(this.dxg_tab2[j].TARGET);
                r_depr_bkamt += Number(this.dxg_tab2[j].FA_DEPR_FAMT);
                r_depr_tramt += Number(this.dxg_tab2[j].FA_DEPR_AMT);
                //console.log(this.dxg_tab2[j]);
            }
            this.txt_ratio = this._formatNumber(r_ratio, 0);
            this.txt_targer = this._formatNumber(r_targer, 0);
            this.txt_depr_tramt = this._formatNumber(r_depr_tramt, 0);
            this.txt_depr_bkamt = this._formatNumber(r_depr_bkamt, 0);
        },
        OnClick_TAB2(e) {
            this.sel_row_tab2_d = e.rowIndex;
        },
        On_DB_TAB2(e) {
            if (e.columnIndex == 2 || e.columnIndex == 3) {
                this.DLG_POP("TAB2_DB");
            }
        },
        On_change_Tab() {
            /*if(this.tab === 0) { this.rbStatus = '1' }
            else if(this.tab === 1) { this.rbStatus = '2' }
            else { this.rbStatus = '3' }
            this.search()*/
        },
        On_Change_gridmaster(e) {
            if (e.rowType == "data") {
                //console.log(e);
                this.U_DATA.PK = e.data.PK;
                this.On_Click('DETAIL');
            }
        },
        On_Click(obj) {
            switch (obj) {
                case "SEARCH":
                    this.DXG_GridData(obj);
                    break;
                case "DETAIL":
                    this.CRT_DATA();
                    break;
                case "DELETE_M":
                    this.SAVE_CRT('DELETE');
                    break;
                case "DELETE_TAB1":
                    this.On_Delete_Tab('TAB1');
                    break;
                case "DELETE_TAB2":
                    this.On_Delete_Tab("TAB2");
                    break;
            }
        },
        async DXG_GridData(obj) {
            var sp = "";
            switch (obj) {
                case 'SEARCH':
                    this.sp = "AC_SEL_6070030_01";
                    const dso = {
                        type: 'grid',
                        selpro: this.sp,
                        para: [this.sel_Company, this.txt_Asset_NO, this.sel_Status, this.sel_Datetype, this.dt_sfr, this.dt_sto, this.sel_Assettype, this.lstBizPlace]
                    }
                    this.dxg_gridmaster = await this._dsoCall(dso, 'select', false);
                    break;
                case 'TAB1':
                    this.sp = "AC_SEL_6070030_03";
                    const dso1 = {
                        type: 'grid',
                        selpro: this.sp,
                        para: [this.U_DATA.PK]
                    }
                    this.dxg_tab1 = await this._dsoCall(dso1, 'select', false);
                    break;
                case 'TAB2':
                    //console.log(this.dt_month);
                    this.sp = "AC_SEL_6070030_04";
                    const dso2 = {
                        type: 'grid',
                        selpro: this.sp,
                        para: [this.U_DATA.PK, this.dt_month]
                    }
                    this.dxg_tab2 = await this._dsoCall(dso2, 'select', false);
                    this.On_Total_Tab2();
                    break;
            }

        },
        async CRT_DATA() {
            var sp = "AC_SEL_6070030_02";
            var param = [this.U_DATA.PK];
            const dso = {
                type: 'control',
                selpro: sp,
                para: param
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.U_DATA = {
                    ...result
                };
                this.DXG_GridData("TAB1");
                this.DXG_GridData("TAB2");
            }
        },
        async SAVE_CRT(obj) {

            var p_action = Number(this.U_DATA.PK) > 0 ? 'UPDATE' : 'INSERT'
            this.U_DATA.PK = p_action == "INSERT" ? 0 : this.U_DATA.PK;
            this.U_DATA._rowstatus = (obj != "DELETE") ? p_action : "DELETE";
            const dso = {
                type: 'control',
                selpro: 'AC_SEL_6070030_02',
                updpro: 'AC_UPD_6070030_01',
                para: [this.U_DATA.PK],
                elname: this.U_PARAM,
                data: this.U_DATA
            }
            const result = await this._dsoCall(dso, 'update', true);
            if (result) {
                if (obj == 'DELETE') {
                    this.DXG_GridData('SEARCH');
                    this.OnNew();
                } else {
                    this.U_DATA = result;
                    this.DXG_GridData("TAB1");
                    this.DXG_GridData("TAB2");
                }

            }
        },
        OnNew() {
            this.U_DATA = this._initArray(this.U_PARAM);
            this.U_DATA.PK = 0
            this.DXG_GridData("TAB1");
            this.DXG_GridData("TAB2");
            this.U_DATA.BK_RATE = '1';
            this.U_DATA.FA_DEPR_RATE = '1';
            this.U_DATA.BOOK_RATE = '1';
            this.U_DATA.TR_RATE = '1';
            this.U_DATA.FA_DEPR_FAMT = 0;

            this.U_DATA.TCO_COMPANY_PK = this.sel_Company;
            this.U_DATA.UNIT = this.cbo_UNIT_U[0].CODE;
            this.U_DATA.CCY = this.txt_Bookccy;
            this.U_DATA.INSTRUMENT = this.sel_Assettype;
            this.U_DATA.FA_STATUS = this.sel_Status;
            this.U_DATA.FA_DEPR_METH = this.cbo_DEPR_U[0].CODE;
            this.U_DATA.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;

            this.U_DATA.FA_DEPR_DATE_ORG = this._CurrentDate();
            this.U_DATA.FA_USE_DATE = this._CurrentDate();
            this.U_DATA.FA_DEPR_DATE = this._CurrentDate();

            this.U_DATA.DEPRECIATED_ENDDATE = "";

            this.On_Total_Tab2();
        },
        On_New_Tab(obj) {
            switch (obj) {
                case 'TAB1':
                    if (Number(this.U_DATA.PK) <= 0) {
                        //this.$refs.alertDialog.showAlert("warning", "Error", "PLS_");
                        return;
                    }
                    var e = {};
                    e._rowstatus = 'I'
                    e.TAC_GFFA_MST_PK = this.U_DATA.PK;
                    e.PK = 0;
                    e.TR_DATE = "";
                    e.VOUCHER_NO = "";
                    e.FD_TYPE = "I";
                    e.FD_FAMT = 0;
                    e.FD_AMT = 0;
                    e.DEPRECIATION_DATE = "";
                    e.FD_DEPR_MM = 0;
                    e.REMARK = "";
                    e.REMARK2 = "";
                    this.dxg_tab1.push(e);
                    this.$refs.grid_tab1.instance.refresh();
                    break;
                case 'TAB2':
                    if (Number(this.U_DATA.PK) <= 0) {
                        //this.$refs.alertDialog.showAlert("warning", "Error", "PLS_SAVE_FIRST");
                        return;
                    }
                    var e = {};
                    e._rowstatus = 'I'
                    e.PK = 0;
                    e.TAC_GFFA_MST_PK = this.U_DATA.PK
                    e.TAC_ABPL_PK = 0;
                    e.PL_CD = "";
                    e.PL_NM = "";
                    e.TAC_ABACCTCODE_PK_EXPE = 0;
                    e.AC_CD = "";
                    e.AC_NM = "";
                    e.TYPE = this.sel_TYPE_U;
                    e.RATIO = 0;
                    e.TARGET = 0;
                    e.FA_DEPR_AMT = 0;
                    e.FA_DEPR_FAMT = 0;
                    e.REMARK = "";
                    e.REMARK2 = "";
                    e.STD_YM = this.dt_month;
                    e.DEPR_FAMT_DD = 0;
                    e.DEPR_AMT_DD = 0;
                    this.dxg_tab2.push(e);
                    this.$refs.grid_tab2.instance.refresh();
                    break;
            }

        },
        async On_Delete_Tab(obj) {
            switch (obj) {
                case 'TAB1':
                    this.dxg_tab1[this.sel_row_tab1_d]._rowstatus = 'D';
                    this.On_Save_Tab(obj);
                    break;
                case 'TAB2':
                    this.dxg_tab2[this.sel_row_tab2_d]._rowstatus = 'D';
                    this.On_Save_Tab(obj);
                    break;
            }
        },
        async On_Save_Tab(obj) {
            switch (obj) {

                case "TAB1":
                    this.$refs.grid_tab1.instance.saveEditData().then(async () => {

                        const dataIsModifiedR = this.dxg_tab1.some(x => x._rowstatus !== "")
                        if (dataIsModifiedR) {
                            const dso = {
                                type: 'grid',
                                selpro: 'AC_SEL_6070030_03',
                                updpro: 'AC_UPD_6070030_02',
                                para: [this.U_DATA.PK],
                                elname: ['_rowstatus', 'TAC_GFFA_MST_PK', 'PK', 'TR_DATE', 'VOUCHER_NO', 'FD_TYPE', 'FD_FAMT', 'FD_AMT', 'DEPRECIATION_DATE', 'FD_DEPR_MM', 'REMARK', 'REMARK2'],
                                data: this.dxg_tab1
                            }
                            this.dxg_tab1 = await this._dsoCall(dso, 'update', true)

                        }
                    });
                    this.sel_row_tab1_d = -1;
                    break;
                case "TAB2":
                    this.$refs.grid_tab2.instance.saveEditData().then(async () => {

                        const dataIsModifiedR = this.dxg_tab2.some(x => x._rowstatus !== "")
                        if (dataIsModifiedR) {
                            const dso = {
                                type: 'grid',
                                selpro: 'AC_SEL_6070030_04',
                                updpro: 'AC_UPD_6070030_05',
                                para: [this.U_DATA.PK, this.dt_month],
                                elname: ['_rowstatus', "PK", "TAC_GFFA_MST_PK", "TAC_ABPL_PK", "PL_CD", "PL_NM", "TAC_ABACCTCODE_PK_EXPE", "AC_CD", "AC_NM", "TYPE", "RATIO", "TARGET", "FA_DEPR_AMT", "FA_DEPR_FAMT", "REMARK", "REMARK2", "STD_YM"],
                                data: this.dxg_tab2
                            }
                            if (Number(this.txt_ratio) > 100) {
                                this.$refs.alertDialog.showAlert("warning", "Error", "RATIO_>_100_CAN_NOT_SAVE");
                                return;
                            }
                            this.dxg_tab2 = await this._dsoCall(dso, 'update', true);

                        }
                    });
                    this.sel_row_tab2_d = -1;
                    break;
            }

        },
        async On_Copy(obj) {
            switch (obj) {
                case "COPY_TAB2":
                    const dso2 = {
                        type: "process",
                        updpro: "AC_COPY_6070030_06",
                        para: [this.U_DATA.PK, this.dt_month]
                    };
                    const result2 = await this._dsoCall(dso2, "process", false);
                    var color_msg2 = result2[0].STATUS == 'E' ? "warning" : "success";
                    this.showNotification(color_msg2, this.$t(result2[0].ERROR_ID) + ": " + result2[0].ERROR_NM, "", 5000);
                    break;
                case "COPY_M":
                    if (this.U_DATA.PK == 0 || this.U_DATA.PK == '' || this.U_DATA.PK == 'null' || this.U_DATA.PK == null) {
                        this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_FIXED_ASSET_CODE_TO_COPY");
                        return;
                    }
                    const dso3 = {
                        type: "process",
                        updpro: "AC_COPY_6070030_FIX",
                        para: [this.U_DATA.PK]
                    };
                    const result3 = await this._dsoCall(dso3, "process", false);
                    if (Number(result3[0].MASTER_PK) > 0) {
                        this.DXG_GridData('SEARCH');
                    }

                    break;
            }
        },
        handleReturnedPartner(data) {
            this.U_DATA.SUPPLIER_NM = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
            this.U_DATA.SUPPLIER_PK = `${data.PK}`;
        },
        async GET_EX_RATE(p_date, p_ccy_trans) {
            if (p_ccy_trans != 'null' && p_ccy_trans != '') {
                var _rate_trans = await this._getExchangeRate(p_date, this.user.TCO_COMPANY_PK, p_ccy_trans);
                this.TRANS_RATE = this._formatCurrency(Number(_rate_trans), '', '2');
            }
        },
        async GET_BOOK_RATE(p_date, p_ccy_book) {
            if (p_ccy_book != 'null' && p_ccy_book != '') {
                var _rate_book = await this._getExchangeRate(p_date, this.user.TCO_COMPANY_PK, p_ccy_book);
                this.BOOKS_RATE = this._formatCurrency(Number(_rate_book), '', '0');
            }
        },
        DLG_POP(obj) {
            var header = [{
                    dataField: "AC_CODE",
                    caption: this.$t("code"),
                    width: 200
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("ac_code"),
                    width: 200
                },
                {
                    dataField: "ACC_NM",
                    caption: this.$t("acc_nm")
                }
            ];
            this.action_dlg = obj;
            this.dialogTitle = this.$t("account");
            this.codeLabel = this.$t("ac_cd");
            this.nameLabel = this.$t("acc_name");
            this.dynamicHeader = header;
            this.procedure = "AC_SEL_GROUP_CODE";
            this.moreParas = null;
            switch (obj) {
                case "GROUP":
                    this.header = [{
                            dataField: "FACODE_ID",
                            caption: this.$t("facode_id"),
                            width: 200
                        },
                        {
                            dataField: "FACODE_NAME",
                            caption: this.$t("facode_name")
                        }
                    ];
                    this.dialogTitle = this.$t("facode_group");
                    this.codeLabel = this.$t("facode_id");
                    this.nameLabel = this.$t("facode_nm");
                    this.dynamicHeader = this.header;
                    this.procedure = "AC_SEL_6070030_Group";
                    this.moreParas = [this.U_DATA.TCO_BUSPLACE_PK];
                    break;
                case "TAB2":
                    //this.moreParas     = [ "A", "AD001" ];
                    this.header = [{
                            dataField: "PL_CD",
                            caption: this.$t("pl_code"),
                            width: 200
                        },
                        {
                            dataField: "PL_NM",
                            caption: this.$t("pl_nm")
                        },
                        {
                            dataField: "PLC_CD",
                            caption: this.$t("plc_cd"),
                            width: 200
                        },
                        {
                            dataField: "PLC_NM",
                            caption: this.$t("plc_nm")
                        }
                    ];
                    this.dialogTitle = this.$t("pl_center");
                    this.codeLabel = this.$t("pl_code");
                    this.nameLabel = this.$t("pl_name");
                    this.dynamicHeader = this.header;
                    this.procedure = "AC_SEL_PL_COMM_POPUP";
                    this.moreParas = ["PL"];
                    break;
                case "TAB2_DB":
                    this.moreParas = ["A", "AE002"];
                    break;
                case "ASSET_ACC":
                    this.moreParas = ["A", "AF001"];
                    break;
                case "DEPR_ACC":
                    this.moreParas = ["A", "AD001"];
                    break;
                case "EXPE_ACC":
                    this.moreParas = ["A", "AE002"];
                    break;
                case "ORIGIN":
                    this.header = [{
                            dataField: "COUNTRY_NO",
                            caption: this.$t("country_no"),
                            width: 200
                        },
                        {
                            dataField: "COUNTRY_CD2",
                            caption: this.$t("country_cd2")
                        },
                        {
                            dataField: "COUNTRY_CD3",
                            caption: this.$t("country_cd3"),
                            width: 200
                        },
                        {
                            dataField: "COUNTRY_NM",
                            caption: this.$t("country_nm")
                        }
                    ];
                    this.dialogTitle = this.$t("country");
                    this.codeLabel = this.$t("country_cd2code");
                    this.nameLabel = this.$t("country_nm");
                    this.dynamicHeader = this.header;
                    this.procedure = "AC_SEL_ORIGIN";

                    break;
                case "SUPPLIER":
                    //this.moreParas     = [ "A", "AE002" ];
                    break;
                case "CHARGER":
                    this.header = [{
                            dataField: "ORG_NM",
                            caption: this.$t("organization_name")
                        },
                        {
                            dataField: "CODE",
                            caption: this.$t("employee_id")
                        },
                        {
                            dataField: "NAME",
                            caption: this.$t("full_name")
                        },
                        {
                            dataField: "FULL_FNAME",
                            caption: this.$t("full_fname")
                        },
                        {
                            dataField: "JOIN_DT",
                            caption: this.$t("join_date")
                        },
                        {
                            dataField: "PL_NM",
                            caption: this.$t("pl_name")
                        }
                    ];
                    this.dialogTitle = this.$t("employee_list");
                    this.codeLabel = this.$t("employee_id");
                    this.nameLabel = this.$t("employee_name");
                    this.dynamicHeader = this.header;
                    this.procedure = "ac_sel_employee_adv";
                    break;
                case "PL_UNIT":
                    this.header = [{
                            dataField: "PL_CD",
                            caption: this.$t("pl_code"),
                            width: 200
                        },
                        {
                            dataField: "PL_NM",
                            caption: this.$t("pl_nm")
                        },
                        {
                            dataField: "PLC_CD",
                            caption: this.$t("plc_cd"),
                            width: 200
                        },
                        {
                            dataField: "PLC_NM",
                            caption: this.$t("plc_nm")
                        }
                    ];
                    this.dialogTitle = this.$t("pl_center");
                    this.codeLabel = this.$t("pl_code");
                    this.nameLabel = this.$t("pl_name");
                    this.dynamicHeader = this.header;
                    this.procedure = "AC_SEL_PL_COMM_POPUP";
                    this.moreParas = ["PL"];
                    break;

            }
            this.autoSearch = true;
            this.$refs.dlg_pop.dialogIsShow = true;
        },
        CallBack_DLG(item) {
            switch (this.action_dlg) {

                case "GROUP":
                    this.U_DATA.TAC_GFFACODE_NM = item.FACODE_ID + '-' + item.FACODE_NAME;
                    this.U_DATA.FA_KIND_CD = item.FA_KIND_CD;
                    this.U_DATA.TAC_GFFACODE_PK = item.PK;
                    this.U_DATA.TAC_ABACCTCODE_PK = item.TAC_ABACCTCODE_PK;
                    this.U_DATA.ABAC_NM = item.FA_AC_NM;
                    this.U_DATA.TAC_ABACCTCODE_PK_DEPR = item.TAC_ABACCTCODE_PK_DEPR;
                    this.U_DATA.DEPR_NM = item.DE_AC_NM;
                    this.U_DATA.TAC_ABACCTCODE_PK_EXPE = item.TAC_ABACCTCODE_PK_EXPE;
                    this.U_DATA.EXPE_NM = item.EX_AC_NM;
                    if (this.chk_Auto == "Y") {
                        this.get_facdauto(this.U_DATA.TAC_GFFACODE_PK, this.sel_LEN_U, this.U_DATA.TCO_BUSPLACE_PK);
                    } else {
                        this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHECK_AUTO_FIRST");
                        return;
                    }
                    break;
                case "TAB2":
                    this.On_New_Tab('TAB2');
                    this.dxg_tab2[this.dxg_tab2.length - 1]._rowstatus = 'I';
                    this.dxg_tab2[this.dxg_tab2.length - 1].PL_CD = item.PL_CD;
                    this.dxg_tab2[this.dxg_tab2.length - 1].PL_NM = item.PL_NM;
                    this.dxg_tab2[this.dxg_tab2.length - 1].TAC_ABPL_PK = item.PL_PK;

                    this.dxg_tab2[this.dxg_tab2.length - 1].AC_CD = this.U_DATA.EXPE_NM.split("-")[0];
                    this.dxg_tab2[this.dxg_tab2.length - 1].AC_NM = this.U_DATA.EXPE_NM.split("-")[1];
                    this.dxg_tab2[this.dxg_tab2.length - 1].TAC_ABACCTCODE_PK_EXPE = this.U_DATA.TAC_ABACCTCODE_PK_EXPE;
                    break;
                case "TAB2_DB":
                    this.dxg_tab2[this.sel_row_tab2_d]._rowstatus = 'U';
                    this.dxg_tab2[this.sel_row_tab2_d].AC_CD = item.AC_CD;
                    this.dxg_tab2[this.sel_row_tab2_d].AC_NM = item.ACC_NM;
                    this.dxg_tab2[this.sel_row_tab2_d].TAC_ABACCTCODE_PK_EXPE = item.TAC_ABACCTCODE_PK;
                    break;
                case "ASSET_ACC":
                    this.U_DATA.TAC_ABACCTCODE_PK = item.TAC_ABACCTCODE_PK
                    this.U_DATA.ABAC_NM = item.AC_CD + " - " + item.ACC_NM;
                    break;
                case "DEPR_ACC":
                    this.U_DATA.TAC_ABACCTCODE_PK_DEPR = item.TAC_ABACCTCODE_PK;
                    this.U_DATA.DEPR_NM = item.AC_CD + " - " + item.ACC_NM;
                    break;
                case "EXPE_ACC":
                    this.U_DATA.TAC_ABACCTCODE_PK_EXPE = item.TAC_ABACCTCODE_PK;
                    this.U_DATA.EXPE_NM = item.AC_CD + " - " + item.ACC_NM;
                    break;
                case "ORIGIN":
                    this.U_DATA.ORIGIN = item.COUNTRY_NO + " - " + item.COUNTRY_NM;
                    break;
                case "SUPPLIER":
                    //this.moreParas     = [ "A", "AE002" ];
                    break;
                case "CHARGER":
                    this.U_DATA.CHARGER = item.CODE + " - " + item.NAME;
                    break;
                case "PL_UNIT":
                    this.U_DATA.TAC_ABPL_PK = item.PL_PK;
                    this.U_DATA.PL_NM = item.PL_CD + ' - ' + item.PL_NM;
                    break;
            }
        },
        async get_facdauto(p_group_pk, p_len, p_tco_busplace_pk) {
            const dso2 = {
                type: "process",
                updpro: "AC_SEL_6070030_06",
                para: [p_group_pk, p_len, p_tco_busplace_pk]
            };
            const result2 = await this._dsoCall(dso2, "process", false);
            this.U_DATA.SEQ = result2[0].SEQ;
            this.U_DATA.FA_CD = result2[0].FA_CD;
        },
        OnchangeAccDept() {
            var tr_rate = Number(this.U_DATA.TR_RATE);
            var bk_rate = Number(this.U_DATA.BK_RATE);
            var book_rate = Number(this.U_DATA.BOOK_RATE);
            var ACCU_amt = Number(this.U_DATA.FD_DFAMT);
            var ACCU_famt = Number(this.U_DATA.FD_DAMT);
            var l_bk_round = 2;

            if (this.txt_Bookccy == this.U_DATA.CCY) {
                ACCU_amt = ACCU_famt;
                this.U_DATA.FD_DAMT = ACCU_amt;
            } else {
                ACCU_amt = Math.round(ACCU_famt * tr_rate / book_rate, l_bk_round);
                this.U_DATA.FD_DAMT = ACCU_amt;
            }
            this.UpdateRemainAMT();
        },
        UpdateRemainAMT() {

            var cost_amt = Number(this.U_DATA.FA_COST);
            var cost_famt = Number(this.U_DATA.FA_FCOST);
            var accum_dept_amt = Number(this.U_DATA.FD_DAMT);
            var accum_dept_famt = Number(this.U_DATA.FD_DFAMT);
            var p_BEGIN_DEPR_FAMT = Number(this.U_DATA.FA_BEGIN_DEPR_FAMT);
            var p_BEGIN_DEPR_AMT = Number(this.U_DATA.FA_BEGIN_DEPR_AMT);
            var SettxtFRemain = 0;
            var SettxtRemain = 0;
            SettxtFRemain = cost_famt - (accum_dept_famt + p_BEGIN_DEPR_FAMT);
            this.U_DATA.REMAIN_FAMT = SettxtFRemain;
            SettxtRemain = cost_amt - (accum_dept_amt + p_BEGIN_DEPR_AMT);
            this.U_DATA.REMAIN_AMT = SettxtRemain;
        },
        UpdateBeginDepr(ind) {
            var tr_rate = Number(this.U_DATA.TR_RATE);
            var bk_rate = Number(this.U_DATA.BK_RATE);
            var book_rate = Number(this.U_DATA.BOOK_RATE);
            var begin_amt = Number(this.U_DATA.FA_BEGIN_DEPR_AMT);
            var begin_famt = Number(this.U_DATA.FA_BEGIN_DEPR_FAMT);
            var l_bk_round = 2;

            if (this.txt_Bookccy == this.U_DATA.CCY) {
                begin_amt = begin_famt;
                this.U_DATA.FA_BEGIN_DEPR_AMT = begin_amt;
                this.U_DATA.FA_BEGIN_DEPR_FAMT = begin_famt;
                this.UpdateRemainAMT();
            } else {
                begin_amt = Math.round(begin_famt * tr_rate / book_rate, l_bk_round);
                this.U_DATA.FA_BEGIN_DEPR_AMT = begin_amt;
                this.U_DATA.FA_BEGIN_DEPR_FAMT = begin_famt;
                this.UpdateRemainAMT();
            }
            this.MonthlyDeprAmt();
        },
        MonthlyDeprAmt() {
            var cost_amt = Number(this.U_DATA.FA_COST);
            var cost_famt = Number(this.U_DATA.FA_FCOST);
            var begin_amt = Number(this.U_DATA.FA_BEGIN_DEPR_AMT);
            var begin_famt = Number(this.U_DATA.FA_BEGIN_DEPR_FAMT);

            var depr_rate = Number(this.U_DATA.FA_DEPR_RATE);
            var depr_TotalMM = Number(this.U_DATA.FA_DEPR_MM);
            var d_yy = Number(this.U_DATA.FA_DEPR_YYYY);
            var d_mm = Number(this.U_DATA.FA_DEPR_YY);
            // var Ex_rate = Number(txtTR_RATE.text);
            var Ex_rate = Number(this.U_DATA.BOOK_RATE);
            var depr_amt = 0;
            var depr_famt = 0;
            var Increase = 0;
            var Decrease = 0;
            var Total = 0;
            var i = 0;
            var oper = 0;
            var l_bk_round = 0,
                l_tr_round = 2;
            //l_bk_round = RoundNumber(txtbookccy.text ) ;
            //l_tr_round = RoundNumber(lstCCY.value) ; 
            var Total_Book = 0;
            for (i = 0; i < this.dxg_tab1.length; i++) {
                if (this.dxg_tab1[i].FD_TYPE == 'I') {
                    oper = 1;
                } else if (this.dxg_tab1[i].FD_TYPE == 'D') {
                    oper = -1;
                }
                if (Number(this.dxg_tab1[i].FD_DEPR_MM) == 0) {
                    Total += 0;
                    Total_Book += 0;
                } else {
                    Total += Math.round(Number(this.dxg_tab1[i].FD_FAMT) / Number(this.dxg_tab1[i].FD_DEPR_MM) * Number(oper), l_tr_round);
                    Total_Book += Number(this.dxg_tab1[i].FD_AMT) / Number(this.dxg_tab1[i].FD_DEPR_MM) * Number(oper);
                }

                //console.log(Total);
                //console.log(Total_Book);
            }
            //console.log(Total_Book);
            //console.log(Total);
            if (d_yy > 0 || d_mm > 0) {
                if (depr_TotalMM == 0) {
                    this.U_DATA.FA_DEPR_FAMT = 0;
                    this.U_DATA.FA_DEPR_AMT = 0;
                } else {
                    depr_famt = Math.round(((cost_famt * depr_rate) / depr_TotalMM + Total), l_tr_round);
                    this.U_DATA.FA_DEPR_FAMT = depr_famt;
                    depr_amt = Math.round(((cost_amt * depr_rate) / depr_TotalMM + Total_Book), l_bk_round);
                    this.U_DATA.FA_DEPR_AMT = depr_amt;
                }

            }
        },
        UpdateCost() {

            var tr_rate = Number(this.U_DATA.TR_RATE);
            var bk_rate = Number(this.U_DATA.BK_RATE);
            var book_rate = Number(this.U_DATA.BOOK_RATE);
            var cost_amt = Number(this.U_DATA.FA_COST);
            var cost_famt = Number(this.U_DATA.FA_FCOST);

            // var accum_dept_amt = Number(txtCOST_FAMT.GetData());
            var accum_dept_amt = Number(this.U_DATA.FD_DAMT);
            var accum_dept_famt = Number(this.U_DATA.FD_DFAMT);
            var BEGIN_DEPR_FAMT = Number(this.U_DATA.FA_BEGIN_DEPR_FAMT);
            var BEGIN_DEPR_AMT = Number(this.U_DATA.FA_BEGIN_DEPR_AMT);
            var REMAIN_FAMT = 0;
            var REMAIN_AMT = 0;
            var l_bk_round = 0,
                l_tr_round = 2;
            //l_bk_round = RoundNumber(txtbookccy.text ) ;
            //l_tr_round = RoundNumber(lstCCY.value) ;

            if (this.txt_Bookccy == this.U_DATA.CCY) {
                cost_amt = cost_famt;
                this.U_DATA.FA_COST = cost_amt;
                this.U_DATA.FA_FCOST = cost_amt;
                REMAIN_AMT = cost_amt - (accum_dept_amt + BEGIN_DEPR_AMT);
                this.U_DATA.REMAIN_AMT = REMAIN_AMT;
                REMAIN_FAMT = cost_famt - (accum_dept_famt + BEGIN_DEPR_FAMT);
                this.U_DATA.REMAIN_FAMT = REMAIN_FAMT;
            } else {
                cost_amt = Math.round(cost_famt * tr_rate / book_rate, l_bk_round);
                this.U_DATA.FA_COST = cost_amt;
                REMAIN_AMT = cost_amt - (accum_dept_amt + BEGIN_DEPR_AMT);
                this.U_DATA.REMAIN_AMT = REMAIN_AMT;
                REMAIN_FAMT = cost_famt - (accum_dept_famt + BEGIN_DEPR_FAMT);
                this.U_DATA.REMAIN_FAMT = REMAIN_FAMT;
            }
            this.MonthlyDeprAmt();
            this.DailyDepr();
        },
        DailyDepr() {
            var cost_amt1 = Number(this.U_DATA.FA_COST);
            var cost_famt1 = Number(this.U_DATA.FA_FCOST);
            var depr_rate = Number(this.U_DATA.FA_DEPR_RATE);
            var depr_dd = Number(this.U_DATA.DAY_DEPR);

            var daily = 0;
            var dailyf = 0;
            var l_bk_round = 0,
                l_tr_round = 2;

            //l_bk_round = RoundNumber(txtbookccy.text ) ;
            //l_tr_round = RoundNumber(lstCCY.value) ;
            //console.log(depr_dd);
            //console.log(this.U_DATA.DEPR_FAMT_DD);
            if (depr_dd == 0) {
                this.U_DATA.DEPR_FAMT_DD = 0;
                this.U_DATA.DEPR_AMT_DD = 0;
            } else {
                daily = Math.round((cost_amt1 * depr_rate) / depr_dd, l_bk_round);
                this.U_DATA.DEPR_AMT_DD = daily;
                dailyf = Math.round((cost_famt1 * depr_rate) / depr_dd, l_tr_round);
                this.U_DATA.DEPR_FAMT_DD = dailyf;
            }
        },
        OnPrint() {},
        OnchangeMonth() {
            this.MonthlyDeprAmt();
            var currYear = Number(this.U_DATA.FA_DEPR_YYYY);
            var currMonth = Number(this.U_DATA.FA_DEPR_YY);
            var updateTotalMonth = (currYear * 12) + currMonth;
            this.U_DATA.FA_DEPR_MM = updateTotalMonth;
            this.UpdateCost();
            this.get_tongsongaykhauhao();
        },
        async get_tongsongaykhauhao() {
            const dso2 = {
                type: "process",
                updpro: "ac_pro_6070030_khau_hao",
                para: [this.U_DATA.FA_DEPR_DATE, this.U_DATA.FA_DEPR_MM]
            };
            const result2 = await this._dsoCall(dso2, "process", false);
            this.U_DATA.DAY_DEPR = result2[0].FA_DD;
            this.DailyDepr();
        },
        OnchangeYear() {
            var currYear = Number(this.U_DATA.FA_DEPR_YYYY);
            var currMonth = Number(this.U_DATA.FA_DEPR_YY);
            var updateTotalMonth = (currYear * 12) + currMonth;
            this.U_DATA.FA_DEPR_MM = updateTotalMonth;
            this.UpdateCost();
            this.get_tongsongaykhauhao();

        },
        _format_amt({
            value
        }) {
            return `${this._formatNumber(value, 0)}`;
        },
        _format2_amt({
            value
        }) {
            return `${this._formatNumber(value, 2)}`;
        },
        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v3',
                para: [this.sel_Company, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
                this.U_DATA.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
            }
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
