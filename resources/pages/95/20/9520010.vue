<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col :md="cols_left" class="clsLeft">
      <v-card class="pa-1" outlined tile :height="this.windowHeight * 0.87">
        <v-row align="center" justify="space-between">
         <v-col cols="12" class="pt-2">
                 <div class="d-flex justify-space-between">
                  <BaseSelect :label="$t('item_group')" :lstData="groupList" item-text="GRP_NM" item-value="PK" v-model="selectedGroup"  />
                  <div class="mx-2"></div>
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" />
                </div>
              </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col cols="12" class="pt-2">
                <v-text-field clearable dense hide-details :label="$t('item')" v-model="txt_item_s" @keypress.enter="onClickButton('btnSearch')"></v-text-field>
              </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
         <v-col cols="6" class="pt-2">
                <v-text-field clearable dense hide-details :label="$t('mold')" v-model="txt_mold_id_s" @keypress.enter="onClickButton('btnSearch')"></v-text-field>
              </v-col>
              <!-- Closing Date -->
              <v-col cols="6" class="pt-2">
                <BaseSelect :label="$t('status')" v-model="sel_status" :lstData="cbo_status" item-text="NAME" item-value="CODE" :text_all="$t('select_all')" />
              </v-col>
        </v-row>
        
        
        <v-row>
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="refGrdSearch" 
                :header="[  {  dataField: 'MOLD_CODE',     caption: this.$t('mold_code') , allowEditing: false ,fixed:true , bgColor: this.bgColor1},
                            {  dataField: 'MOLD_NAME',     caption: this.$t('mold_name') , allowEditing: false }, 
                            {  dataField: 'GRP_NM',        caption: this.$t('mold_group') , allowEditing: false },
                        ]"
                  sel_procedure="LG_SEL_9520010_1_NOCACHE" 
                  :filter_paras="[this.PO_DEPT_PK, 
                                  this.selectedGroup, 
                                  this.txt_item_s, 
                                  this.txt_mold_id_s, 
                                  this.sel_status ]" 
                  :max_height="heightGridLeft" 
                  @onRowPrepared="onCellPrepared1"
                  @cellClick="onCellClickGrdSearch"
                  @is_process="isProcessing = $event"
                 />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-1">
      <v-card class="pa-1" outlined tile :height="this.windowHeight * 0.87">
       
        <v-row align="center" justify="space-between" no-gutters>
          <v-card class="pt-0" width="100%" color="#ACEEEE">
            <v-row align="center" justify="space-between" no-gutters class="pt-0">
              <v-col md="1" class="pa-2" align="left">
                <v-btn class="ma-1" icon tile color="success" @click="onShowLeft" :disabled="isPopYN || isProcessing">
                  <v-icon>{{
                        this.isShowLeft == true
                          ? "mdi-arrow-left-thick"
                          : "mdi-arrow-right-thick"
                      }}
                  </v-icon>
                </v-btn>
              </v-col>
              <v-col md="7" class="pa-2">
                <input type="radio" id="radDeliID" value="0" v-model="radType" />
                <label class="px-1" v-bind:style="{ color: radType == '0' ? 'blue' : '' }" for="radDeliID">{{ $t("mold_info") }}</label>
                <input type="radio" id="radSaleTermID" value="1" v-model="radType" />
                <label class="px-1" v-bind:style="{ color: radType == '1' ? 'blue' : '' }" for="radSaleTermID">{{ $t("maintain_schedule") }}</label>
                <input type="radio" id="radExtensID" value="2" v-model="radType" />
                <label class="px-1" v-bind:style="{ color: radType == '2' ? 'blue' : '' }" for="radExtensID">{{ $t("others_info") }}</label>
               
              </v-col>
             
              <v-col md="4" class="pt-0">
              
              </v-col>
            </v-row>
          </v-card>
        </v-row>
        <!-- Delivery 1 -->
        <v-row align="center" justify="space-between" no-gutters class="clsDelivery">
          <v-col md="12" class="pa-2">
            <v-row>
                <v-col md="2" class="pt-0">
                    <BaseInput :label="$t('item')" v-model="txt_item_code"  />
                </v-col>  
                <v-col md="4" class="pt-0">
                    <BaseInput :label="$t('item_name')" v-model="txt_item_name"  />
                </v-col> 
                <v-col md="3" class="pt-0">
                    <div class="d-flex align-center justify-space-between">
                    <BaseDatePicker :label="$t('use_date_from')" v-model="dt_use_date_from" />
                    <div class="mx-2"> ~ </div>
                    <BaseDatePicker :label="$t('use_date_to')" v-model="dt_use_date_to" />
                    </div>
                </v-col> 
               
                <v-col md="3" class="pt-0">
                  
                </v-col> 
            </v-row>
           
            <v-row>
                <v-col md="2" class="pt-0">
                    <BaseInput :label="$t('mold_id')" v-model="txt_mold_id"  />
                </v-col>  
                <v-col md="4" class="pt-0">
                    <BaseInput :label="$t('mold_name')" v-model="txt_mold_name"  />
                </v-col> 
                <v-col md="3" class="pt-0">
                    <div class="d-flex align-center justify-space-between">
                    <BaseInput :label="$t('uom')" v-model="uom" />
                    <div class="mx-2">   </div>
                    <BaseInput :label="$t('status')" v-model="status" />
                    </div>
                </v-col> 
                <v-col md="3" class="pt-0">
                 
                </v-col> 
            </v-row>
           
            <!--them tab o day-->
             <div>
              <!-- Tabs -->
              <v-tabs fixed-tabs background-color="#FCE5CD" class="mb-2" height="30" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" :color="currentTheme" :show-arrows="$vuetify.breakpoint.xsOnly" v-model="pop_tab_idx">
                <v-tab>{{ $t('part') }}</v-tab>
                <v-tab>{{ $t('cavity') }}</v-tab> 
                <v-tab>{{ $t('prod_item') }}</v-tab> 
                <v-tab>{{ $t('sales') }}</v-tab>
                <v-tab>{{ $t('rnd') }}</v-tab>
                <v-tab>{{ $t('prod') }}</v-tab>
                <v-tab>{{ $t('qc') }}</v-tab>
              </v-tabs>
            </tab>
            <v-tabs-items  v-model="pop_tab_idx" v-resize="onResize">
                   <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                      <DataGridView column-resizing-mode="widget" 
                       ref="refGrdPart" 
                       sel_procedure="LG_SEL_9520010_PART_NOCACHE" 
                       :auto_load="false" 
                       :max_height="heightGridLeft- 200" 
                       :filter_paras="[this.modelMaster.PK]" 
                       :header="[ {  dataField: 'SEQ',     caption: this.$t('seq') , allowEditing: false ,fixed:true , bgColor: this.bgColor1},
                                  {  dataField: 'PART_CODE',     caption: this.$t('part_code') , allowEditing: false }, 
                                  {  dataField: 'PART_NAME',        caption: this.$t('part_name_en') , allowEditing: false },
                                  {  dataField: 'UOM',        caption: this.$t('uom') , allowEditing: false },
                                  {  dataField: 'PART_NAME_1',        caption: this.$t('part_name_vn') , allowEditing: false },
                                  {  dataField: 'PART_NAME_2',        caption: this.$t('part_name_kr') , allowEditing: false },
                                ]"
                      />
                   </v-tab-item>
                   <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                      <DataGridView column-resizing-mode="widget" 
                        ref="refGrdcavity" 
                        sel_procedure="LG_SEL_9520010_CAVITY_NOCACHE" 
                        :auto_load="false"  
                        :max_height="heightGridLeft- 200"  
                        :filter_paras="[this.modelMaster.PK]" 
                        :header="[ {  dataField: 'SEQ',     caption: this.$t('seq') , allowEditing: false ,width:40, bgColor: this.bgColor1},
                                  {  dataField: 'CAVITY_CODE',     caption: this.$t('cavity_code') , allowEditing: false,width:120 }, 
                                  {  dataField: 'DESCRIPTION',        caption: this.$t('remark') , allowEditing: false,width:500 },
                                
                                ]"
                      />
                   </v-tab-item>
                   <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                      <DataGridView column-resizing-mode="widget" 
                        ref="refGrd_prod_item" 
                        sel_procedure="LG_SEL_9520010_PROITEM_NOCACHE" 
                        :auto_load="false"  
                        :max_height="heightGridLeft- 200"  
                        :filter_paras="[this.modelMaster.PK]" 
                        :header="[ {  dataField: 'ITEM_CODE',     caption: this.$t('item_code') , allowEditing: false ,width:150, bgColor: this.bgColor1},
                                   {  dataField: 'ITEM_NAME',     caption: this.$t('item_name') , allowEditing: false ,width:220 }, 
                                   {  dataField: 'DESCRIPTION',        caption: this.$t('remark') , allowEditing: false  ,width:400},
                                
                                ]"
                       />
                   </v-tab-item>
                   <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                         <v-row dense align="center" justify="space-between">
                              <v-col md="4" class="pt-0">
                                  <BaseInput :label="$t('upper')" v-model="txt_upper" />
                              </v-col>
                               <v-col md="4" class="pt-0">
                                <BaseInput :label="$t('mold_amount ')" v-model="txtmold_amount" />
                              </v-col>
                              <v-col md="4" class="pt-0">
                                  <BaseInput :label="$t('upper')" v-model="txtInspectionNo" />
                              </v-col>
                          </v-row>
                   </v-tab-item>
                    <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                         <v-row dense align="center" justify="space-between">
                              <v-col md="4" class="pt-0">
                                  <BaseInput :label="$t('upper')" v-model="txt_upper" />
                              </v-col>
                               <v-col md="4" class="pt-0">
                                <BaseInput :label="$t('mold_amount ')" v-model="txtmold_amount" />
                              </v-col>
                               <v-col md="4" class="pt-0">
                                  <BaseInput :label="$t('upper')" v-model="txtInspectionNo" />
                                  
                              </v-col>
                          </v-row>
                   </v-tab-item>
                    <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                         <v-row dense align="center" justify="space-between">
                              <v-col md="4" class="pt-0">
                                  <BaseInput :label="$t('upper')" v-model="txt_upper" />
                              </v-col>
                               <v-col md="4" class="pt-0">
                                <BaseInput :label="$t('mold_amount ')" v-model="txtmold_amount" />
                              </v-col>
                               <v-col md="4" class="pt-0">
                                  <BaseInput :label="$t('upper')" v-model="txtInspectionNo" />
                                  
                              </v-col>
                          </v-row>
                   </v-tab-item>
                    <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                          <v-row>
                              <v-col md="6" class="pt-0">
                                  <BaseInput :label="$t('sample_location ')" v-model="txt_tqc_sample_location" />
                              </v-col>  
                              <v-col md="6" class="pt-0">
                              </v-col> 
                          </v-row>
                          <v-row>
                              <v-col md="6" class="pt-0">
                                  <BaseCheckbox :label="$t('terminate_yn')" true-value="Y" false-value="N" v-model="terminate_yn" />
                              </v-col>  
                              <v-col md="6" class="pt-0">
                              </v-col> 
                          </v-row>
                   </v-tab-item>
            </v-tabs-items>
            </div>  
            
            <!--end them tab detail-->
          </v-col>
        </v-row>
        <!-- Discount  -->
        <!-- Sales Term  -->
        <v-row align="center" justify="space-between" no-gutters class="clsSales">
          <v-col md="12" class="pa-2">
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="4" class="pt-0">
                <BaseSelect :label="$t('ord_type')" v-model="modelMaster.ORDER_TYPE" :lstData="dataList.lstOrdType" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClickLabel('ORD_TYPE')" />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseSelect :label="$t('price_type')" v-model="modelMaster.PRICE_TYPE" :lstData="dataList.lstPriceType" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClickLabel('PRICE_TYPE')" />
              </v-col>
              <v-col md="4" class="pt-0">
                <v-text-field :label="$t('emp_name')" v-model="modelMaster.EMP_NM" background-color="#CFD8DC" placeholder=" " readonly dense hide-details />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="4" class="pt-0">
                <BaseSelect :label="$t('pay_method')" v-model="modelMaster.PAY_FORM" :lstData="dataList.lstPayMethod" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClickLabel('PAY_METHOD')" />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseSelect :label="$t('pay_term')" v-model="modelMaster.PAY_TERM" :lstData="dataList.lstPayTerm" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClickLabel('PAY_TERM')" />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput :label="$t('sale_rep')" v-model="modelMaster.SALE_REP" />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('ccy')" v-model="modelMaster.CCY_UNIT" :lstData="dataList.lstExRate" item-text="NAME" item-value="CODE" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EXCHANGE_RATE" number="0" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('disc_rate')" v-model="modelMaster.DISCOUNT_RATE" :lstData="dataList.lstDiscRate" item-text="NAME" item-value="CODE" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('tax_rate')" v-model="modelMaster.TAX_RATE" :lstData="dataList.lstTaxRate" item-text="NAME" item-value="CODE" />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput :label="$t('buy_rep')" v-model="modelMaster.BUY_REP" />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="3" class="pt-0">
                <BaseInput :label="$t('ord_amt')" v-model="modelMaster.ORD_AMT" :number="formatNumber.ITEM_AMT" />
              </v-col>
              <v-col md="3" class="pt-0">
                <BaseInput :label="$t('disc_amt')" v-model="modelMaster.DISCOUNT_AMOUNT" :number="formatNumber.ITEM_AMT" />
              </v-col>
              <v-col md="3" class="pt-0">
                <BaseInput :label="$t('tax_amt')" v-model="modelMaster.TAX_AMT" :number="formatNumber.TAX_AMT" />
              </v-col>
              <v-col md="3" class="pt-0">
                <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" :number="formatNumber.TOTAL_AMT" />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <!-- Extension Info  -->
        <v-row align="center" justify="space-between" no-gutters class="clsExtension">
          <v-col md="12" class="pa-2">
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="3" class="pt-0">
                <BaseSelect :label="$t('priority')" v-model="modelMaster.ORD_PRIORITY" :lstData="dataList.lstPriority" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClickLabel('PRIORITY')" />
              </v-col>
              <v-col md="3" class="pt-0">
                <BaseSelect :label="$t('prod_type')" v-model="modelMaster.PRO" :lstData="dataList.SALE_TYPE" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClickLabel('PROD_TYPE')" />
              </v-col>
              <v-col md="3" class="pt-0">
                <BaseSelect :label="$t('stock_type')" v-model="modelMaster.STOCK_TYPE" :lstData="dataList.lstStockType" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClickLabel('STOCK_TYPE')" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput :label="$t('contract_no')" v-model="modelMaster.CONTRACT_NO" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker :label="$t('contract_dt')" v-model="modelMaster.CONTRACT_DATE" />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="4" class="pt-0">
                <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('remark_1')" rows="3" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="4" class="pt-0">
                <v-textarea v-model="modelMaster.ATT02" :label="$t('remark_2')" rows="3" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="4" class="pt-0">
                <v-textarea v-model="modelMaster.ATT03" :label="$t('remark_3')" rows="3" clearable dense hide-details placeholder=" " />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <!-- Remark  -->
        <v-row align="center" justify="space-between" no-gutters class="clsRemark">
          <v-col md="12" class="pa-2">
            <v-row align="center" justify="space-between" class="pt-2">
              <v-col md="3" class="pt-0">
                <v-textarea v-model="modelMaster.ATT05" :label="$t('remark_5')" rows="2" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="3" class="pt-0">
                <v-textarea v-model="modelMaster.ATT06" :label="$t('remark_6')" rows="2" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="3" class="pt-0">
                <v-textarea v-model="modelMaster.ATT07" :label="$t('remark_7')" rows="2" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="3" class="pt-0">
                <v-textarea v-model="modelMaster.ATT08" :label="$t('remark_8')" rows="2" clearable dense hide-details placeholder=" " />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="3" class="pt-0">
                <v-textarea v-model="modelMaster.ATT09" :label="$t('remark_9')" rows="2" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="3" class="pt-0">
                <v-textarea v-model="modelMaster.ATT10" :label="$t('remark_10')" rows="2" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="3" class="pt-0">
                <v-textarea v-model="modelMaster.ATT11" :label="$t('remark_11')" rows="2" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="3" class="pt-0">
                <v-textarea v-model="modelMaster.ATT12" :label="$t('remark_12')" rows="2" clearable dense hide-details placeholder=" " />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="4" class="pt-0">
                <v-textarea v-model="modelMaster.PRODUCTION_MARKS" :label="$t('prod_remarks')" rows="3" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="4" class="pt-0">
                <v-textarea v-model="modelMaster.MARKING_MARKS" :label="$t('marking_remarks')" rows="3" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="4" class="pt-0">
                <v-textarea v-model="modelMaster.FINISHING_MARKS" :label="$t('finishing_remarks')" rows="3" clearable dense hide-details placeholder=" " />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-2">
              <v-col md="6" class="pt-0">
                <v-textarea v-model="modelMaster.PACKING_MARKS" :label="$t('packing_remarks')" rows="3" clearable dense hide-details placeholder=" " />
              </v-col>
              <v-col md="6" class="pt-0">
                <v-textarea v-model="modelMaster.SHIPPING_MARKS" :label="$t('shipping_remarks')" rows="3" clearable dense hide-details placeholder=" " />
              </v-col>
            </v-row>
          </v-col>
        </v-row>

        
      </v-card>
    </v-col>
  </v-row>
  <v-dialog max-width="500" v-model="isShowReportDialog">
    <v-card v-resize="onResize">
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("report_dialog") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="isShowReportDialog = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-1">
        <v-container>
          <v-row no-gutters>
            <v-col md="12" class="pa-1">
              <v-card class="pa-1" outlined tile>
                <v-row align="center" justify="space-between" class="pt-2">
                  <v-col class="px-1 py-2" md="8">
                    <v-select v-model="modelSearch.REPORT" :items="dataList.lstReport" item-text="CODEDESC" item-value="CODEKEY" placeholder=" " :label="$t('report')" persistent-hint dense hide-details />
                  </v-col>
                  <v-col class="px-1 py-2" md="4">
                    <v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnPrint')" dark>
                      <v-icon>mdi-file-excel</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
  <so-item-price-dialog ref="refSOItemPriceDialog" @callBackData="callBackSOItemPrice" />
  <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
  <billto-dialog ref="billtoDialog" @callBackData="mappingBillTo" />
  <deli-loc-dialog ref="delilocdialog" @returnPartnerLocInfo="mappingDeliLoc" />
  <employee-dialog ref="employeeDialog" @callBackData="mappingEmp" />
  <alert-dialog ref="alertDialog" />
  <logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode" />
  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem" />
  <free-item-dialog ref="refFreeItemServiceDialog" @callBackData="callBackFreeItemService" />
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <submit-dialog ref="refSubmitConfirm" @onConfirm="onSubmit()" />
</v-container>
</template>

<script>
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import PartnerLocDialog from "@/components/dialog/PartnerLocDialog";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import LogisticCodeDialog from "@/components/dialog/CommonCodeDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog_V2";
import SOItemPrice from "@/pages/20/10/2010021_POP01";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    "partner-dialog": PartnerDialog,
    "billto-dialog": PartnerDialog,
    "deli-loc-dialog": PartnerLocDialog,
    "employee-dialog": EmployeeDialog,
    "alert-dialog": AlertDialog,
    "logistic-code-dialog": LogisticCodeDialog,
    "free-item-dialog": FreeItemDialog,
    "so-item-price-dialog": SOItemPrice,
    "confirm-dialog": ConfirmDialog,
    "submit-dialog": ConfirmDialog,
  },

  data: () => ({

    txt_item_code:'',
    txt_item_name:'',
    txt_mold_id:'',
    txt_mold_name:'',
    tab: null,
    pop_tab_idx         : 0,
    f_lag0              : true,
    f_lag1              : true,
    f_lag2              : true,
    f_lag3              : true,
    f_lag4              : true,
    f_lag5              : true,
    f_lag6              : true,
    txt_tqc_sample_location:'',
    txt_upper:'',
    txtmold_amount:'',
    PO_DEPT_PK: null,
    selectedGroup: null,
    groupList: [],
    txt_item_s: '',
    txt_mold_id_s: '',
    cbo_status: [],
    lstSTATUS:'',
    sel_status: "",
    objClick: "",
    isShowMold: false,
    radType: "",
    submitType: "",
    bgColor1: "#FCE5CD",
    visibleDetail: {
      REQ_ITEM_CD: false,
      REQ_ITEM_NM: false,
      REQ_QTY: false,
      REQ_UOM: false,
      UNIT_PRICE: false,
      ITEM_AMT: false,
      VAT_RATE: false,
      VAT_AMT: false,
      TOTAL_AMT: false,
      DC_RATE_1: false,
      DC_RATE_2: false,
      DC_RATE_3: false,
      DC_RATE_4: false,
      DC_AMT_1: false,
      DC_AMT_2: false,
      DC_AMT_3: false,
      DC_AMT_4: false,
      DC_AMT_TT: false,
    },

    modelSearch: {
      FROM_DT: "",
      TO_DT: "",
      SLIP_NO: "",
      SEARCH_NO: "",
      STATUS: "",
      USER_YN: "Y",
      FACTORY: "",
      REPORT: "",
    },

    modelMaster: {
      ACTION: "",
      PK: "",
      ORDER_DT: "",
      SLIP_NO: "",
      STATUS: "",
      TLG_IT_STITEM_PK: "",
      ITEM_CODE: "",
      ITEM_NAME: "",
      BILL_TO_PK: "",
      BILL_TO_ID: "",
      BILL_TO_NAME: "",
      DELI_TO_PK: "",
      DELI_TO_ID: "",
      DELI_TO_NAME: "",
      DELI_METHOD: "",
      DELI_TERM: "",
      DELI_LOC_PK: "",
      DELI_LOC: "",
      EX_NATION: "",
      DEST_NATION: "",
      PO_NO: "",
      EX_PORT: "",
      DEST_PORT: "",
      PO_DATE: "",
      ORDER_TYPE: "",
      PRICE_TYPE: "",
      PAY_FORM: "",
      PAY_TERM: "",
      EMP_PK: "",
      EMP_NM: "",
      ORD_AMT: 0,
      TAX_AMT: 0,
      TOTAL_AMT: 0,
      TAX_RATE: 0,
      CCY_UNIT: "",
      EXCHANGE_RATE: 1,
      SALE_REP: "",
      BUY_REP: "",
      ORD_PRIORITY: "",
      SALE_TYPE: "",
      STOCK_TYPE: "",
      DESCRIPTION: "",
      ATT01: "",
      ATT02: "",
      CONTRACT_NO: "",
      CONTRACT_DATE: "",
      ATT05: "",
      ATT06: "",
      ATT07: "",
      ATT08: "",
      ATT09: "",
      ATT10: "",
      ATT11: "",
      ATT12: "",
      ETD: "",
      ETA: "",
      DISCOUNT_AMOUNT: "",
      DISCOUNT_RATE: "",
      PRODUCTION_MARKS: "",
      MARKING_MARKS: "",
      FINISHING_MARKS: "",
      PACKING_MARKS: "",
      SHIPPING_MARKS: "",
      TLG_PR_FACTORY_PK: "",
    },

    dataList: {
      lstFactory: [],
      lstStockType: [],
      lstProType: [],
      lstPriority: [],
      lstDiscRate: [],
      lstTaxRate: [],
      lstExRate: [],
      lstPayTerm: [],
      lstPayMethod: [],
      lstPriceType: [],
      lstOrdType: [],
      lstDestPort: [],
      lstExport: [],
      lstFactoryMaster: [],
      lstDestNation: [],
      lstExNation: [],
      lstDeliTerm: [],
      lstDeliMethod: [],
      lstStatus: [],
      lstReport: [],
    },
    dsGrdSearch: [],
    dsGrdFinishGood: [],
    dsGrdService: [],
    txtQty: 0,
    txtRows: 0,
    isShowSOItemPriceDialog: false,
    isShowLeft: true,
    cols_right: 9,
    cols_left: 3,
    isPopYN: false,
    isEnabled: true,
    isShowColFinishGoods: false,
    isShowReportDialog: false,

    formatNumber: {
      ORD_QTY: 0,
      ORD_UNIT_PRICE: 0,
      ITEM_AMT: 0,
      TAX_AMT: 0,
      TOTAL_AMT: 0,
      ST_QTY: 0,
      ORD_UNIT: 0,
      LOT_UNIT: 0,
      LOT_QTY: 0,
      DISCOUNT_QTY: 0,
      MASK_ORD_QTY: "###,###,###",
      MASK_UNIT_PRICE: "###,###,###",
      MASK_ITEM_AMT: "###,###,###",
      MASK_TAX_AMT: "###,###,###",
      MASK_TOTAL_AMT: "###,###,###",
      MASK_ST_QTY: "###,###,###",
      MASK_ORD_UNIT: "###,###,###",
      MASK_LOT_UNIT: "###,###,###",
      MASK_LOT_QTY: "###,###,###",
      MASK_DISCOUNT_AMT: "###,###,###",
    },
  }),
  /*############### computed ######################*/
  computed: {
          user() {
            return this.$store.getters["auth/user"];
          },
          heightGridLeft() {
            return this.windowHeight * 0.62;
          },
          heightGridDetail() {
            return this.windowHeight * 0.45 + (this.radType == "4" ? -50 : 0);
          },
          heightGridSOItemPriceSearch() {
            return this.windowHeight - 700;
          },
          heightGridSOItemPriceSelected() {
            return this.windowHeight - 700;
          },
          limitHeight()  { return (this.windowHeight -370)
          },   
          
  },
   /*############### mounted ######################*/
  mounted() {
          this.getListCodes();
          this.getListCodes1();
          let today = new Date();
          this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
          this.modelMaster.EMP_NM = this.user.EMP_ID + " - " + this.user.USER_NAME;
  },
  /*############### created ######################*/
  created() {
    let today = new Date();
    this.lstCompany = this.user.TCO_COMPANY_PK;
    this.radType = "0";
    this.modelMaster.DC_TYPE_10 = this.$t("type_10");
    this.modelMaster.DC_TYPE_20 = this.$t("type_20");
    this.modelMaster.DC_TYPE_30 = this.$t("type_30");
    this.onChangeFormat("select");
    this.getListCodes() 
    this.getListCodes1();
  },
  /*############### watch ######################*/
  watch: {
          radType(value) {
            this.onShowMaster(value);
          },
          "modelMaster.DELI_TO_PK"(val) {
            if (this._hasValue(val)) {
              this.onChangeFormat("select");
            }
          },
          "modelMaster.ORDER_TYPE"(val) {
            this.isShowMold = val == "20" ? true : false;
          },
          isShowMold(val) {
            this.$refs.refGrdFinishGood.reRender();
          },
          "modelMaster.DISCOUNT_RATE"(val) {
            this.onChangeRate("DISCOUNT");
          },
          "modelMaster.TAX_RATE"(val) {
            this.onChangeRate("TAX");
          },
          //------------------------------
          pop_tab_idx(val)
          {
            this.searchTab();
          } ,
          //-------end pop_tab_idx------------ 
  },
  methods: 
  {
        async getListCodes1() 
        {
            let lstCommoncode = await this._getCommonCode2( ['MOLD_01'],  this.user.TCO_COMPANY_PK  );
            this.cbo_status= lstCommoncode[0];
            const dsoGroup =  { type: "list",
                                selpro: "LG_SEL_9520010_GROUP"
                              };
            const result = await this._dsoCall(dsoGroup, "select", false);
            if (result) {
              this.groupList = result;
            } else {
              this.groupList = [];
            } 
        },
        /************************************ */
        searchTab()
        {
            switch(this.pop_tab_idx)
            {
                case 0:
                    this.$refs.refGrdPart.loadData(); 
                break;
                case 1:
                      this.$refs.refGrdcavity.loadData(); 
                break;
                case 2:
                      this.$refs.refGrd_prod_item.loadData(); 
                break;
                case 3:
                   // this.$refs.dataGridInOutCharge.loadData();
                  break;
                case 4:
                   // this.$refs.dataGridServiceItemDetail.loadData(); 
                break; 
                case 5:
                   // this.$refs.GRD_SYNC_COMPARE.loadData(); 
                break;     
                              
            }   
            
        },
        /*********************************** */
        onCellDbClick(_event) 
        {
          this.cellDblClickGrdDetail = _event;
          this.objClick = _event.column.dataField;
          switch (_event.column.dataField) {
            case "MEASURE_ITEM_NM":
            case "LABEL_ITEM_NM":
            case "STICKER_STICK_NM":
              //this.$refs.refFreeItem2Dialog.dialogIsShow = true;
              break;
          }
  },

   
    async getListCodes() {
      this.dataList.lstFactory = await this._getFactoryByUsery(
        this.user.PK,
        this.user.PR_LEVEL
      );
      this.dataList.lstFactory.unshift({
        PK: "",
        TEXT: "",
      });
      this.dataList.lstFactoryMaster = [...this.dataList.lstFactory];
      this.modelSearch.FACTORY = "";
      let lstCommoncode = await this._getCommonCode2(
        [
          "LG2010020",
          "LGCM0250",
          "LGCM0260",
          "LGCM0210",
          "IEBS0020",
          "LGCM0220",
          "IEBS0021",
          "LGSA1020",
          "LGCM0130",
          "LGCM0110",
          "LGCM0120",
          "LG201002A",
          "LGCM0100",
          "LGSA1060",
          "LGSA1040",
          "LGSA1030",
          "LGSA1050",
        ],
        this.user.TCO_COMPANY_PK
      );
      this.dataList.lstStatus = lstCommoncode[0];
      this.dataList.lstDeliMethod = lstCommoncode[1];
      this.dataList.lstDeliTerm = lstCommoncode[2];
      this.dataList.lstExNation = lstCommoncode[3];
      this.dataList.lstExport = lstCommoncode[4];
      this.dataList.lstDestNation = lstCommoncode[5];
      this.dataList.lstDestPort = lstCommoncode[6];
      this.dataList.lstOrdType = lstCommoncode[7];
      this.dataList.lstPriceType = lstCommoncode[8];
      this.dataList.lstPayMethod = lstCommoncode[9];
      this.dataList.lstPayTerm = lstCommoncode[10];
      this.dataList.lstTaxRate = lstCommoncode[11];
      this.dataList.lstExRate = lstCommoncode[12];
      this.dataList.lstDiscRate = lstCommoncode[13];
      this.dataList.lstPriority = lstCommoncode[14];
      this.dataList.lstProType = lstCommoncode[15];
      this.dataList.lstStockType = lstCommoncode[16];
      this.dataList.lstStatus.unshift({
        CODE: "",
        NAME: "",
      });
    },
    resetInputData() {
      let oldFactory = this.modelMaster.TLG_PR_FACTORY_PK;
      this.modelMaster.PK = "";
      this.modelMaster = {
        ACTION: "",
        PK: "",
        ORDER_DT: "",
        SLIP_NO: "",
        STATUS: "",
        TLG_IT_STITEM_PK: "",
        ITEM_CODE: "",
        ITEM_NAME: "",
        BILL_TO_PK: "",
        BILL_TO_ID: "",
        BILL_TO_NAME: "",
        DELI_TO_PK: "",
        DELI_TO_ID: "",
        DELI_TO_NAME: "",
        DELI_METHOD: "",
        DELI_TERM: "",
        DELI_LOC_PK: "",
        DELI_LOC: "",
        EX_NATION: "",
        DEST_NATION: "",
        PO_NO: "",
        EX_PORT: "",
        DEST_PORT: "",
        PO_DATE: "",
        ORDER_TYPE: "",
        PRICE_TYPE: "",
        PAY_FORM: "",
        PAY_TERM: "",
        EMP_PK: "",
        EMP_NM: "",
        ORD_AMT: 0,
        TAX_AMT: 0,
        TOTAL_AMT: 0,
        TAX_RATE: 0,
        CCY_UNIT: "",
        EXCHANGE_RATE: 1,
        SALE_REP: "",
        BUY_REP: "",
        ORD_PRIORITY: "",
        SALE_TYPE: "",
        STOCK_TYPE: "",
        DESCRIPTION: "",
        ATT01: "",
        ATT02: "",
        CONTRACT_NO: "",
        CONTRACT_DATE: "",
        ATT05: "",
        ATT06: "",
        ATT07: "",
        ATT08: "",
        ATT09: "",
        ATT10: "",
        ATT11: "",
        ATT12: "",
        ETD: "",
        ETA: "",
        DISCOUNT_AMOUNT: "",
        DISCOUNT_RATE: "",
        PRODUCTION_MARKS: "",
        MARKING_MARKS: "",
        FINISHING_MARKS: "",
        PACKING_MARKS: "",
        SHIPPING_MARKS: "",
        TLG_PR_FACTORY_PK: "",
      };

      this.modelMaster.TLG_PR_FACTORY_PK = oldFactory;
      this.modelMaster.ORDER_DT = this._CurrentDate("");
      this.modelMaster.ETD = this._CurrentDate("");
      this.modelMaster.ETA = this._CurrentDate("");

      this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_NM = this.user.EMP_ID + " - " + this.user.USER_NAME;

      this.$refs.refGrdFinishGood.Clear();
      this.$refs.refGrdService.Clear();
    },
    onShowMaster(value) {
      $(".clsDelivery").hide();
      $(".clsSales").hide();
      $(".clsExtension").hide();
      $(".clsRemark").hide();
      $(".clsDiscount").hide();
      $(".clsDetail").show();
      switch (value) {
        case "0":
          $(".clsDelivery").show();
          break;
        case "1":
          $(".clsSales").show();
          break;
        case "2":
          $(".clsExtension").show();
          break;
        case "3":
          $(".clsRemark").show();
          $(".clsDetail").hide();
          break;
        case "4":
          $(".clsDiscount").show();
          break;
      }
    },
    OnRowPrepared(e) {
      if (e.rowType === "data") {
        switch (e.data.STATUS) {
          case "00":
            e.rowElement.style.color = "red";
            e.rowElement.style.backgroundColor = "white";
            break;
          case "10":
            e.rowElement.style.color = "red";
            e.rowElement.style.backgroundColor = "white";
            break;
          case "20":
            e.rowElement.style.backgroundColor = "#e2efda";
            break;
          case "30":
            e.rowElement.style.backgroundColor = "#ffff00";
            break;
          case "40":
            e.rowElement.style.backgroundColor = "#f2f2f2";
            break;
        }
      }
    },
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 3;
          this.cols_right = 9;
        } else {
          this.cols_left = 4;
          this.cols_right = 8;
        }
      }
    },
    mappingPartner(item) {
      if (item) {
        this.modelMaster.DELI_TO_PK = item.PK;
        this.modelMaster.DELI_TO_ID = item.PARTNER_ID;
        this.modelMaster.DELI_TO_NAME =
          item.PARTNER_ID + " - " + item.PARTNER_NAME;

        if (!this._hasValue(this.modelMaster.BILL_TO_PK)) {
          this.modelMaster.BILL_TO_PK = item.PK;
          this.modelMaster.BILL_TO_ID = item.PARTNER_ID;
          this.modelMaster.BILL_TO_NAME =
            item.PARTNER_ID + " - " + item.PARTNER_NAME;
          this.DSO_GRD_2010021_3("select");
        }
      }
    },

    onClearDeliTo() {
      this.modelMaster.DELI_TO_PK = "";
      this.modelMaster.DELI_TO_ID = "";
      this.modelMaster.DELI_TO_NAME = "";
    },
    mappingBillTo(item) {
      if (item) {
        this.modelMaster.BILL_TO_PK = item.PK;
        this.modelMaster.BILL_TO_ID = item.PARTNER_ID;
        this.modelMaster.BILL_TO_NAME =
          item.PARTNER_ID + " - " + item.PARTNER_NAME;

        this.DSO_GRD_2010021_3("select");
      }
    },

    onClearBillTo() {
      this.modelMaster.BILL_TO_PK = "";
      this.modelMaster.BILL_TO_ID = "";
      this.modelMaster.BILL_TO_NAME = "";
    },
    openDeliLoc() {
      this.$refs.delilocdialog.dialogIsShow = true;
      this.$refs.delilocdialog.selectedCompany = this.user.TCO_COMPANY_PK;
      this.$refs.delilocdialog.partnerPK = this.deli_to_m_pk;
    },
    mappingDeliLoc(item) {
      if (item) {
        this.modelMaster.DELI_LOC_PK = item.PK;
        this.modelMaster.DELI_LOC = item.LOC_NM;
      }
    },

    onClearDeliLoc() {
      this.modelMaster.DELI_LOC_PK = "";
      this.modelMaster.DELI_LOC = "";
    },

    openEmployeeDialog() {
      this.$refs.employeeDialog.dialogIsShow = true;
    },

    onClearEmployee() {
      this.modelMaster.EMP_PK = "";
      this.modelMaster.EMP_NM = "";
    },
    mappingEmp(item) {
      if (item) {
        this.modelMaster.EMP_PK = item.PK;
        this.modelMaster.EMP_NM = item.EMP_ID + " - " + item.FULL_NAME;
      }
    },
    onLpad(xval) {
      var l_result;
      if (xval < 10) {
        l_result = "000" + xval + "0";
      } else if (xval < 100) {
        l_result = "00" + xval + "0";
      } else if (xval < 1000) {
        l_result = "0" + xval + "0";
      }
      return l_result;
    },
    callBackSOItemPrice(objData) {
      if (objData) {
        objData.forEach((item) => {
          let seq = this.onLpad(
            this.$refs.refGrdFinishGood.getDataSource().length + 1,
            5
          );
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO + "-" + seq;
          insertRow.SEQ_NUM = seq;
          insertRow.TLG_KL_RF_DESIGN_MAP_PK = "";
          insertRow.TLG_MA_MOLD_PK = "";
          insertRow.MOLD_CODE = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = "";
          insertRow.ST_UOM = item.ORD_UOM;
          insertRow.ST_ORD_QTY = 0;
          insertRow.REF_UNIT_PRICE = "";
          insertRow.ORD_UOM = item.ORD_UOM;
          insertRow.ORD_UNIT = 1;
          insertRow.ORD_QTY = 0;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.LOT_UNIT = "";
          insertRow.LOT_QTY = "";
          insertRow.LOT_UOM = "";
          insertRow.ITEM_AMOUNT = 0;
          insertRow.DISCOUNT_AMOUNT = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.SALE_UNIT_PRICE = item.UNIT_PRICE;
          insertRow.SALE_AMOUNT = 0;
          insertRow.ITEM_ETD = this.modelMaster.ETD.replace(/-/g, "");
          insertRow.ITEM_ETA = this.modelMaster.ETA.replace(/-/g, "");

          insertRow.DESCRIPTION = "";
          insertRow.ITEM_TYPE = "";
          insertRow.REF01_UOM = item.REF_UOM_1;
          insertRow.REF01_RATE = item.REF_UOM_RATE_1;
          insertRow.REF01_UNIT_PRICE = 0;
          insertRow.REF01_QTY = 0;

          insertRow.REF02_UOM = item.REF_UOM_2;
          insertRow.REF02_RATE = item.REF_UOM_RATE_2;
          insertRow.REF02_UNIT_PRICE = 0;
          insertRow.REF02_QTY = 0;

          insertRow.REF03_UOM = item.REF_UOM_3;
          insertRow.REF03_RATE = item.REF_UOM_RATE_3;
          insertRow.REF03_UNIT_PRICE = 0;
          insertRow.REF03_QTY = 0;
          insertRow.PRICE_TYPE = item.PRICE_TYPE_CODE;

          this.onComputeAmt(insertRow);
          this.$refs.refGrdFinishGood.addRowStruct(insertRow);
          this.$refs.refGrdFinishGood.reFresh();
        });
      }
    },
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let seq = this.onLpad(
            this.$refs.refGrdFinishGood.getDataSource().length + 1,
            5
          );
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO + "-" + seq;
          insertRow.SEQ_NUM = seq;
          insertRow.TLG_KL_RF_DESIGN_MAP_PK = "";
          insertRow.TLG_MA_MOLD_PK = "";
          insertRow.MOLD_CODE = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = item.CUST_ITEM_CODE;
          insertRow.ST_UOM = item.UOM;
          insertRow.ST_ORD_QTY = 0;
          insertRow.REF_UNIT_PRICE = "";
          insertRow.ORD_UOM = item.UOM;
          insertRow.ORD_UNIT = 1;
          //insertRow.ORD_MIN_QTY = 1;
          insertRow.ORD_QTY = 0;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.LOT_UNIT = "";
          insertRow.LOT_QTY = "";
          insertRow.LOT_UOM = "";
          insertRow.ITEM_AMOUNT = 0;
          insertRow.DISCOUNT_AMOUNT = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.SALE_UNIT_PRICE = item.SALE_PRICE;
          insertRow.SALE_AMOUNT = 0;
          insertRow.ITEM_ETD = this.modelMaster.ETD.replace(/-/g, "");
          insertRow.ITEM_ETA = this.modelMaster.ETA.replace(/-/g, "");

          insertRow.DESCRIPTION = "";
          insertRow.ITEM_TYPE = "";
          insertRow.REF01_UOM = item.UOM_01;
          insertRow.REF01_RATE = item.RATE_01;
          insertRow.REF01_UNIT_PRICE = item.UNIT_PRICE_01;
          insertRow.REF01_QTY = 0;

          insertRow.REF02_UOM = item.UOM_02;
          insertRow.REF02_RATE = item.RATE_02;
          insertRow.REF02_UNIT_PRICE = item.UNIT_PRICE_02;
          insertRow.REF02_QTY = 0;

          insertRow.REF03_UOM = item.UOM_03;
          insertRow.REF03_RATE = item.RATE_03;
          insertRow.REF03_UNIT_PRICE = item.UNIT_PRICE_03;
          insertRow.REF03_QTY = 0;

          this.onComputeAmt(insertRow);
          this.$refs.refGrdFinishGood.addRowStruct(insertRow);
          this.$refs.refGrdFinishGood.reFresh();
        });
      }
    },
    callBackFreeItemService(objData) {
      if (objData) {
        objData.forEach((item) => {
          let seq = (
            this.$refs.refGrdService.getDataSource().length +
            1 +
            ""
          ).padStart(2, "0");
          let insertRow = {};
          insertRow.PK = "";
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO + "" + seq;
          insertRow.SEQ_NUM = seq;
          insertRow.REF_NO = "";
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = "";
          insertRow.ORD_QTY = 0;
          insertRow.ORD_UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.ITEM_AMOUNT = 0;

          this.$refs.refGrdService.addRowStruct(insertRow);
          this.$refs.refGrdService.reFresh();
        });
      }
    },
    onClickLabel(obj) {
      if (this.isPopYN) {
        return;
      }
      switch (obj) {
        case "DELI_TO":
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case "BILL_TO":
          this.$refs.billtoDialog.dialogIsShow = true;
          break;
        case "DELI_METHOD":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGCM0250";
          break;
        case "DELI_TERM":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGCM0260";
          break;
        case "EX_NATION":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGCM0210";
          break;
        case "DEST_NATION":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGCM0220";
          break;
        case "EX_PORT":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "IEBS0020";
          break;
        case "DEST_PORT":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "IEBS0021";
          break;
        case "ORD_TYPE":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGSA1020";
          break;
        case "PRICE_TYPE":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGCM0130";
          break;
        case "PAY_METHOD":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGCM0110";
          break;
        case "PAY_TERM":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGCM0120";
          break;
        case "PRIORITY":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGSA1040";
          break;
        case "PROD_TYPE":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGSA1030";
          break;
        case "STOCK_TYPE":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGSA1050";
          break;
        case "SOITEMPRICE_CUST":
          this.$refs.SOItemPrice_CustDialog.dialogIsShow = true;
          break;
      }
    },
    onClickButton(obj) {
      if (obj != "btnAgreeCF") {
        this.objClick = obj;
      }
      switch (obj) {
        case "btnSearch":
          //this.DSO_GRD_2010020('select');
          this.$refs.refGrdSearch.loadData();
          break;
        case "btnAddNewMaster":
          this.resetInputData();
          break;
        case "btnSaveMaster":
          if (this.onSaveValidate()) {
            let action = "";
            if (!this._hasValue(this.modelMaster.PK)) {
              action = "insert";
            } else {
              action = "update";
            }
            this.onUpdMaster(action);
          }
          break;
        case "btnDelMaster":
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnFreeItem":
          
          break;
        case "btnSaveFinishGood":
          
          break;
        case "btnSubmit":
          break;
        case "btnCancel":
         
          break;

        case "btnDelFinishGood":
         
          break;
        case "btnSOItemPrice":
        
          break;
        case "btnSaveService":
          
          break;
        case "btnDelService":
        
          break;
        case "btnAddService":
        
          break;
        case "btnPrint":
          this.onReport();
          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnSaveMaster":
              let action = "";
              if (!this._hasValue(this.modelMaster.PK)) {
                action = "insert";
              } else {
                action = "update";
              }
              this.onUpdMaster(action);
              break;
            case "btnDelMaster":
              this.onUpdMaster("delete");
              break;

            case "btnDelService":
              this.$refs.refGrdService.deleteRows();
              break;
            case "btnDelFinishGood":
              //this.$refs.refGrdFinishGood.deleteRows();
              break;
              // case "btnSubmit":
              //   this.onProcess("CONFIRM");
              // break;
              // case "btnCancel":
              //   this.onProcess("CANCEL");
              // break;
          }
      }
    },

    onSaveValidate() {
      if (this.modelMaster.DELI_TO_PK == "") {
        this.$refs.alertDialog.showAlert(
          "error",
          "Error",
          "PLEASE_INPUT_DELI_TO"
        );
        return false;
      } else if (this.modelMaster.BILL_TO_PK == "") {
        this.$refs.alertDialog.showAlert(
          "error",
          "Error",
          "PLEASE_INPUT_BILL_TO_FIRST"
        );
        return false;
      } else if (this.modelMaster.FACTORY == "") {
        this.$refs.alertDialog.showAlert(
          "error",
          "Error",
          "PLEASE_SELECT_FACTORY_FIRST"
        );
        return false;
      }

      for (var i = 0; i < this.dsGrdFinishGood.length; i++) {
        if (
          !this._hasValue(this.dsGrdFinishGood[i].ST_ORD_QTY) &&
          !this._hasValue(this.dsGrdFinishGood[i].ORD_QTY)
        ) {
          this.$refs.alertDialog.showAlert(
            "error",
            "Error",
            this.$t("msg_pls_input_quantity_for_row") +
            " " +
            this.dsGrdFinishGood[i].SEQ
          );
          return false;
        }

        // if(this.dsGrdFinishGood[i].ORD_MIN_QTY > 1 && this.dsGrdFinishGood[i].ORD_MIN_QTY > his.dsGrdFinishGood[i].ORD_QTY){
        //   this.$refs.alertDialog.showAlert("error", "Error", this.$t("msg_pls_check_ord_qty_is_smaller_min_qty_for_row")+" "+this.dsGrdFinishGood[i].SEQ);
        //   return false;
        // }
      }
      return true;
    },
    onCellClickGrdFinishGood(e) {
     // this.$refs.refGrdFinishGood.instance.focus(e.cellElement);
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInserted(e) {
      this.dsGrdFinishGood.unshift(e.data);
      this.dsGrdFinishGood.pop();
    },

    onCheckUpdated(e, colName) {
      if (
        colName == "ST_ORD_QTY" ||
        colName == "ORD_UNIT" ||
        colName == "ORD_QTY" ||
        colName == "LOT_UNIT" ||
        colName == "LOT_QTY" ||
        colName == "UNIT_PRICE" ||
        colName == "ITEM_AMOUNT" ||
        colName == "DISCOUNT_AMOUNT" ||
        colName == "TOTAL_AMOUNT" ||
        colName == "TAX_AMOUNT"
      ) {
        this.onCellChangeValue(e.data, colName);
      }

      //this.onComputeAmt(e.data);
    },

    rowInsertedService(e) {
      this.dsGrdService.unshift(e.data);
      this.dsGrdService.pop();
    },

    onCheckUpdatedService(e) {},

    onCellChangeValue(row, col) {
      /* Change the ST qty or
          Change the ORDER unit

       'PK','TLG_CO_SALEORDER_M_PK','SO_ITEM_NO','SEQ_NUM','TLG_KL_RF_DESIGN_MAP_PK','TLG_MA_MOLD_PK','MOLD_CODE','TLG_IT_ITEM_PK','ITEM_CODE','ITEM_NAME',
                              'CUST_ITEM_NM','ST_UOM','ST_ORD_QTY','REF_UNIT_PRICE','ORD_UOM','ORD_UNIT','ORD_QTY','UNIT_PRICE','LOT_UNIT','LOT_QTY','LOT_UOM','ITEM_AMOUNT','DISCOUNT_AMOUNT','TAX_AMOUNT','TOTAL_AMOUNT',
                              'SALE_UNIT_PRICE','SALE_AMOUNT','ITEM_ETD','ITEM_ETA','DESCRIPTION','ITEM_TYPE','P_31','REF01_UOM','REF01_RATE','REF01_UNIT_PRICE',
                              'REF01_QTY','REF02_UOM','REF02_RATE','REF02_UNIT_PRICE','REF02_QTY','REF03_UOM','REF03_RATE','REF03_UNIT_PRICE','REF03_QTY'  
        */
      if (col == "ST_ORD_QTY" || col == "ORD_UNIT") {
        if (this._hasValue(row.ORD_UNIT)) {
          if (Number(row.ORD_UNIT) != 0) {
            let ord_qty = Number(row.ST_ORD_QTY) / Number(row.ORD_UNIT);
           

            if (
              this._hasValue(row.REF01_RATE) &&
              this._hasValue(row.REF01_UOM)
            ) {
              let qty_01 = Number(row.ST_ORD_QTY) / Number(row.REF01_RATE);
              
            }

            if (
              this._hasValue(row.REF02_RATE) &&
              this._hasValue(row.REF02_UOM)
            ) {
              let qty_02 = Number(row.ST_ORD_QTY) / Number(row.REF02_RATE);
             
            }
            if (
              this._hasValue(row.REF03_RATE) &&
              this._hasValue(row.REF03_UOM)
            ) {
              let qty_03 = Number(row.ST_ORD_QTY) / Number(row.REF03_RATE);
              
            }

            this.onComputeAmt(row);
          }
        }
      }

      /* Change the ORDER qty */
      if (col == "ORD_QTY") {
        let st_qty = Number(row.ORD_QTY) * Number(row.ORD_UNIT);
       
        row.ST_ORD_QTY = st_qty;

        if (this._hasValue(row.REF01_RATE) && this._hasValue(row.REF01_UOM)) {
          let qty_01 = Number(row.ST_ORD_QTY) / Number(row.REF01_RATE);
        
        }

        if (this._hasValue(row.REF02_RATE) && this._hasValue(row.REF02_UOM)) {
          let qty_02 = Number(row.ST_ORD_QTY) / Number(row.REF02_RATE);
          
        }
        if (this._hasValue(row.REF03_RATE) && this._hasValue(row.REF03_UOM)) {
          let qty_03 = Number(row.ST_ORD_QTY) / Number(row.REF03_RATE);
         
        }

        this.onComputeAmt(row);
      }

      /* Change the Order Unit Price*/
      if (col == "UNIT_PRICE") {
        let tempUnitPrice = Number(row.UNIT_PRICE) / Number(grow.ORD_UNIT);


        let up_01 = Number(tempUnitPrice) * Number(row.REF01_RATE);
        row.REF01_UNIT_PRICE = up_01.toFixed(6);

        let up_02 = Number(tempUnitPrice) * Number(row.REF02_RATE);
        row.REF01_UNIT_PRICE = up_02.toFixed(6);

        var up_03 = Number(tempUnitPrice) * Number(row.REF03_RATE);
        row.REF01_UNIT_PRICE = up_03.toFixed(6);
      }
    },

    onComputeAmt(item) {
     
    },

    onSum() {
     
    },

    //==============================================================================================
    onChangeRate(pos) {
      
    },

    onCellClickGrdSearch(_event) {
        if (_event.data) {
          this.modelMaster.PK = _event.data.PK;
          this.txt_item_code = _event.data.ITEM_CODE;
          this.txt_item_name = _event.data.ITEM_NAME;
          this.txt_mold_id = _event.data.MOLD_CODE;
          this.txt_mold_name = _event.data.MOLD_NAME;
          this.dt_use_date_from = _event.data.START_DATE;
          this.dt_use_date_to = _event.data.END_DATE;
          this.uom = _event.data.UOM;
          this.status = _event.data.UOM;
          this.$refs.refGrdPart.loadData();
          this.$refs.refGrdcavity.loadData();
          this.$refs.refGrd_prod_item.loadData();
          
        }
    },

    onCellPrepared(e) {
      if (
        e.rowType == "data" &&
        (e.column.dataField == "ORD_QTY" || e.column.dataField == "UNIT_PRICE")
      ) {
        let colorEnableEdit =
          this.modelMaster.STATUS == "APPROVED" ? "" : "#F9FBE7";
        //this.$refs.grdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
    /***********************************************/
    onCellPrepared1(e) 
    {      
       console.log(' onCellPrepared1=' +  e);
      /* if(e.rowType === "data") 
        {
            var dataField_ = e.column.dataField;
            console.log(' e.column.dataField=' +  e.column.dataField);
            if(dataField_ == "MOLD_CODE" ){
                e.cellElement.style.backgroundColor = "RED";
                e.cellElement.style.fontWeight = "bold";
            }
        }*/
    },
    /***********************************************/
    onSubmit() {
      this.LG_PRO_2010021_1("update");
    },

    async onReport() {
      try {
        this.processingDialog = true;
        var res = await this.$axios.$get(
          "/report/rpt2010020/" + this.modelSearch.REPORT, {
            responseType: "blob",
            params: {
              para: [{
                MASTER_PK: this.modelMaster.PK,
              }, ],
            },
          }
        );

        if (res) {
          this.processingDialog = false;
          this.showNotification(
            "success",
            this.$t("export_report_successful"),
            "",
            4000
          );
          let blob = new Blob([res], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });
          let url = window.URL.createObjectURL(blob);
          //console.log(url)
          window.open(url);
        } else {
          this.processingDialog = false;
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }
      } catch (e) {
        this.processingDialog = false;
        this.showNotification("danger", e.message, "", 4000);
      }
    },
    callBackLogisticCode(obj) {},
    //==================================================================================

    onSetItemSequence() {
     
    },

    async onUpdMaster(action) {
      this.modelMaster._rowstatus = action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_2010021_1_NOCACHE",
        updpro: "LG_UPD_2010021_1",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "ORDER_DT",
          "SLIP_NO",
          "STATUS",
          "TLG_IT_STITEM_PK",
          "ITEM_CODE",
          "ITEM_NAME",
          "BILL_TO_PK",
          "BILL_TO_ID",
          "BILL_TO_NAME",
          "DELI_TO_PK",
          "DELI_TO_ID",
          "DELI_TO_NAME",
          "DELI_METHOD",
          "DELI_TERM",
          "DELI_LOC_PK",
          "DELI_LOC",
          "EX_NATION",
          "DEST_NATION",
          "PO_NO",
          "EX_PORT",
          "DEST_PORT",
          "PO_DATE",
          "ORDER_TYPE",
          "PRICE_TYPE",
          "PAY_FORM",
          "PAY_TERM",
          "EMP_PK",
          "EMP_ID",
          "EMP_NM",
          "ORD_AMT",
          "TAX_AMT",
          "TOTAL_AMT",
          "TAX_RATE",
          "CCY_UNIT",
          "EXCHANGE_RATE",
          "SALE_REP",
          "BUY_REP",
          "ORD_PRIORITY",
          "SALE_TYPE",
          "STOCK_TYPE",
          "DESCRIPTION",
          "ATT01",
          "ATT02",
          "CONTRACT_NO",
          "CONTRACT_DATE",
          "ATT05",
          "ATT06",
          "ATT07",
          "ATT08",
          "ATT09",
          "ATT10",
          "ATT11",
          "ATT12",
          "ETD",
          "ETA",
          "DISCOUNT_AMOUNT",
          "DISCOUNT_RATE",
          "PRODUCTION_MARKS",
          "MARKING_MARKS",
          "FINISHING_MARKS",
          "PACKING_MARKS",
          "SHIPPING_MARKS",
          "TLG_PR_FACTORY_PK",
        ],
        data: this.modelMaster,
      };
      const row = await this._dsoCall(dso, action, false);

      if (row) {
        if (this.modelMaster._rowstatus == "DELETE") {
          this.resetInputData();
        } else {
          this.modelMaster = {
            ...row,
          };
          if (action == "update" || action == "insert") {
            let newPK = this.modelMaster.PK;
           
            this.$refs.refGrdService.setValueColumnIfNull(
              "TLG_CO_SALEORDER_M_PK",
              newPK
            );
            this.onSetItemSequence();
           // this.$refs.refGrdFinishGood.saveData();
            this.$refs.refGrdService.saveData();
          } else if (action == "select") {
            this.$refs.refGrdPart.loadData();
            this.$refs.refGrdService.loadData();
          }
        }

        this.isEnabled = this.modelMaster.STATUS == "APPROVED" ? false : true;
      }
    },
    /*NOTE: */
    async DSO_GRD_2010020(action = "update") {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_2010020",
        para: [
          this.modelSearch.FROM_DT,
          this.modelSearch.TO_DT,
          this.modelSearch.SLIP_NO,
          this.modelSearch.SEARCH_NO,
          this.modelSearch.STATUS,
          this.user.THR_ABEMP_PK,
          this.modelSearch.USER_YN ? "Y" : "N",
          this.modelSearch.FACTORY,
        ],
      };
      this.dsGrdSearch = await this._dsoCall(dso, action, false);
    },
    /*NOTE: */
    async DSO_GRD_2010021_3() {
      const dso = {
        type: "control",
        selpro: "LG_SEL_2010021_3_NOCACHE",
        para: [this.modelMaster.BILL_TO_PK],
        data: this.modelMaster,
      };
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.modelMaster.DC_TYPE_10 = row.DC_TYPE_10;
        this.modelMaster.RATE_1_10 = row.DC_RATE_1_10;
        this.modelMaster.RATE_2_10 = row.DC_RATE_2_10;
        this.modelMaster.RATE_3_10 = row.DC_RATE_3_10;
        this.modelMaster.RATE_4_10 = row.DC_RATE_4_10;
        this.modelMaster.DC_TYPE_20 = row.DC_TYPE_20;
        this.modelMaster.RATE_1_20 = row.DC_RATE_1_20;
        this.modelMaster.RATE_2_20 = row.DC_RATE_2_20;
        this.modelMaster.RATE_3_20 = row.DC_RATE_3_20;
        this.modelMaster.RATE_4_20 = row.DC_RATE_4_20;
        this.modelMaster.DC_TYPE_30 = row.DC_TYPE_30;
        this.modelMaster.RATE_1_30 = row.DC_RATE_1_30;
        this.modelMaster.RATE_2_30 = row.DC_RATE_2_30;
        this.modelMaster.RATE_3_30 = row.DC_RATE_3_30;
        this.modelMaster.RATE_4_30 = row.DC_RATE_4_30;
      }
    },
    /*NOTE: */
    async onChangeFormat(action = "select") {
      const dso = {
        type: "control",
        selpro: "LG_SEL_2010021_0_NOCACHE",
        para: [this.modelMaster.DELI_TO_PK],
      };
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        if (!this._hasValue(this.modelMaster.PK)) {
          this.modelMaster.BILL_TO_PK = row.BILL_TO_PK;
          this.modelMaster.BILL_TO_ID = row.BILL_TO_ID;
          this.modelMaster.BILL_TO_NAME = row.BILL_TO_NAME;
          this.modelMaster.DELI_METHOD = row.DELI_METHOD;
          this.modelMaster.DELI_TERM = row.DELI_TERM;
          this.modelMaster.DELI_LOC_PK = row.DELI_LOC_PK;
          this.modelMaster.DELI_LOC = row.DELI_LOC;
          this.modelMaster.EX_NATION = row.EX_NATION;
          this.modelMaster.DEST_NATION = row.DEST_NATION;
          this.modelMaster.EX_PORT = row.EX_PORT;
          this.modelMaster.DEST_PORT = row.DEST_PORT;
          this.modelMaster.ORDER_TYPE = row.ORDER_TYPE;
          this.modelMaster.PRICE_TYPE = row.PRICE_TYPE;
          this.modelMaster.PAY_FORM = row.PAY_FORM;
          this.modelMaster.PAY_TERM = row.PAY_TERM;
          this.modelMaster.CCY_UNIT = row.CCY_UNIT;
          this.modelMaster.ORD_PRIORITY = row.ORD_PRIORITY;
          this.modelMaster.TAX_RATE = row.TAX_RATE;
          this.modelMaster.SALE_TYPE = row.SALE_TYPE;
          this.modelMaster.STOCK_TYPE = row.STOCK_TYPE;
          this.modelMaster.DISCOUNT_RATE = row.DISCOUNT_RATE;
        }
        this.formatNumber.ORD_QTY = row.ORD_QTY;
        this.formatNumber.ORD_UNIT_PRICE = row.ORD_UNIT_PRICE;
        this.formatNumber.ITEM_AMT = row.ITEM_AMT;
        this.formatNumber.TAX_AMT = row.TAX_AMT;
        this.formatNumber.TOTAL_AMT = row.TOTAL_AMT;
        this.formatNumber.ST_QTY = row.ST_QTY;
        this.formatNumber.ORD_UNIT = row.ORD_UNIT;
        this.formatNumber.LOT_UNIT = row.LOT_UNIT;
        this.formatNumber.LOT_QTY = row.LOT_QTY;
        this.formatNumber.DISCOUNT_QTY = row.DISCOUNT_QTY;
        this.formatNumber.MASK_ORD_QTY = row.MASK_ORD_QTY;
        this.formatNumber.MASK_UNIT_PRICE = row.MASK_UNIT_PRICE;
        this.formatNumber.MASK_ITEM_AMT = row.MASK_ITEM_AMT;
        this.formatNumber.MASK_TAX_AMT = row.MASK_TAX_AMT;
        this.formatNumber.MASK_TOTAL_AMT = row.MASK_TOTAL_AMT;
        this.formatNumber.MASK_ST_QTY = row.MASK_ST_QTY;
        this.formatNumber.MASK_ORD_UNIT = row.MASK_ORD_UNIT;
        this.formatNumber.MASK_LOT_UNIT = row.MASK_LOT_UNIT;
        this.formatNumber.MASK_LOT_QTY = row.MASK_LOT_QTY;
        this.formatNumber.MASK_DISCOUNT_AMT = row.MASK_DISCOUNT_AMT;

        this.$refs.refGrdFinishGood.reRender();
      }
    },

    async LG_PRO_2010021_1(action = "update") {
      const dso = {
        type: "process",
        updpro: "LG_PRO_2010021_2",
        para: [this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.onUpdMaster("select");
      }
    },
    /*NOTE: */
    async LG_LST_2010020(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_2010020",
        para: _param,
      };
      switch (_param[0]) {
        case "FACTORY":
          const lstFactoryTemp = await this._dsoCall(dso, "select", false);
          if (lstFactoryTemp) {
            this.dataList.lstFactory = [...lstFactoryTemp];
            this.dataList.lstFactoryMaster = [...lstFactoryTemp];
            this.dataList.lstFactory.unshift({
              CODEKEY: "",
              CODEDESC: "",
            });
            this.modelMaster.TLG_PR_FACTORY_PK =
              this.dataList.lstFactoryMaster.length > 0 ?
              this.dataList.lstFactoryMaster[0].CODEKEY :
              "";
          }
          break;
        case "REPORT":
          // this.dataList.lstReport = await this._dsoCall(dso, 'select', false);
          // this.modelSearch.REPORT = this.dataList.lstReport.length>0 ? this.dataList.lstReport[0].CODEKEY : "";
          break;
      }
    },
  },
};
</script>
