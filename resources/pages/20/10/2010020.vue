<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
      <v-col :md="cols_left" class="clsLeft">
        <v-row align="center" justify="space-between" no-gutters >
          <v-col md="5" class="pt-2">
            <BaseDatePicker :label="$t('from_dt')" v-model="modelSearch.FROM_DT" start />
          </v-col>
          <v-col md="5" class="pt-2">
            <BaseDatePicker :label="$t('to_dt')" v-model="modelSearch.TO_DT" today />
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" />
            </div>
          </v-col>
         </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <v-text-field clearable dense hide-details :label="$t('po_so_no')" v-model="modelSearch.SLIP_NO" placeholder=" " />
          </v-col>                 
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <v-text-field clearable dense hide-details :label="$t('style_partner')" v-model="modelSearch.SEARCH_NO" placeholder=" "/>
          </v-col>                 
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <v-select v-model="modelSearch.FACTORY" :items="dataList.lstFactory" item-text="CODEDESC" item-value="CODEKEY" :label="$t('factory')"
                placeholder=" " persistent-hint dense hide-details />
           </v-col>                 
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="8" class="py-1">
            <v-select v-model="modelSearch.STATUS" :items="dataList.lstStatus" item-text="NAME" item-value="CODE"
                placeholder=" " :label="$t('status')" persistent-hint dense hide-details />
          </v-col>   
          <v-col md="4" class="py-1">
            <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelSearch.USER_YN" />
          </v-col>                 
         </v-row>
         <v-row>
          <v-col md="12" class="py-1">
            <DxDataGrid ref="refGrdSearch" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dsGrdSearch" 
              :height="heightGridLeft" :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true"
              @rowPrepared="OnRowPrepared" :column-auto-width="true" @cell-click="onCellClickGrdSearch">
                <DxPaging v-if="dsGrdSearch.length < 500" :page-size="dsGrdSearch.length" />
                <DxScrolling v-else mode="infinite" />
                <DxColumn data-field="PK" :visible="false"
                    dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="ORDER_DT" :caption="$t('grd1_date')" 
                            data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="PARTNER_NM" :caption="$t('grd1_partner')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="CLOSE_YN" :caption="$t('grd1_close_yn')" 
                            dataType="string" :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxSelection mode="single" show-check-boxes-mode="none" />
            </DxDataGrid>
          </v-col>
        </v-row>
      </v-col>
      <v-col :md="cols_right" class="pa-1">
          <v-row align="center" justify="space-between" no-gutters > 
            <v-col md="1" class="pa-1" align="left">
              <v-btn class="ma-1" icon tile color="success" @click="onShowLeft" :disabled="isPopYN||isProcessing" >
                <v-icon>{{ this.isShowLeft == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
              </v-btn>
            </v-col>  
            <v-col md="2" class="pa-1">
              <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.ORDER_DT" today />
            </v-col>
            <v-col md="2" class="pa-1" >  
              <v-text-field dense hide-details :label="$t('so_no')" v-model="modelMaster.SLIP_NO" placeholder=" "/>
            </v-col>
            <v-col md="2" class="pa-1" align="center">
              <b style="color:red; " >{{$t(modelMaster.STATUS)}}</b>
            </v-col>            
            <v-col  md="5" class="pa-1" align="right">
              <v-btn icon tile color="success" :disabled="isPopYN||isProcessing" @click="onClickButton('btnAddNewMaster')">
                <v-icon>mdi-plus-thick</v-icon>
              </v-btn>
              <v-btn icon tile color="error" :disabled="isPopYN||isProcessing" @click="onClickButton('btnDelMaster')">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon tile :color="currentTheme" :disabled="isPopYN||isProcessing" @click="onClickButton('btnSaveMaster')">
                <v-icon>mdi-content-save</v-icon>
              </v-btn>

              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"    
                    :disabled="modelMaster.STATUS=='APPROVED' || modelMaster.STATUS == ''"
                    @click="onClickButton('btnSubmit')"
                    v-on="on"
                  >
                    <v-icon>mdi-check-circle</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("btn_submit") }}</span>
              </v-tooltip>    

              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"                   
                    :disabled="modelMaster.STATUS!='APPROVED'"
                    @click="onClickButton('btnCancel')"
                    v-on="on"
                  >
                    <v-icon>mdi-cancel</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("cancel") }}</span>
              </v-tooltip>          

              <v-btn icon tile color="#78909C" :disabled="isPopYN||isProcessing" v-show="false" @click="onClickButton('btnAttachFile')" :title="$t('btn_attachfile')">
                <v-icon>mdi-attachment</v-icon>
              </v-btn>
              <v-btn icon tile color="success" :disabled="isProcessing" v-show="false"   @click="isShowReportDialog = true" dark>
                <v-icon>mdi-file-excel</v-icon>
              </v-btn>
            </v-col>         
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >            
            <v-col md="8" class="px-1 py-2">
              <input type="radio" id="radDeliID" value="0" v-model="radType">
                <label class="px-1" v-bind:style="{color: radType=='0' ? 'blue' : ''}"  for="radDeliID">{{$t('tab_delivery')}}</label>
              <input type="radio" id="radDiscID" value="4" v-model="radType">
                <label class="px-1" v-bind:style="{color: radType=='4' ? 'blue' : ''}" for="radDiscID">{{$t('tab_discount')}}</label>
              <input type="radio" id="radSaleTermID" value="1" v-model="radType">
                <label class="px-1" v-bind:style="{color: radType=='1' ? 'blue' : ''}" for="radSaleTermID">{{$t('tab_sales_term')}}</label>
              <input type="radio" id="radExtensID" value="2" v-model="radType">
              <label class="px-1" v-bind:style="{color: radType=='2' ? 'blue' : ''}" for="radExtensID">{{$t('tab_extension_info')}}</label>
              <input type="radio" id="radRemarkID" value="3" v-model="radType">
              <label class="px-1" v-bind:style="{color: radType=='3' ? 'blue' : ''}" for="radRemarkID">{{$t('tab_remark')}}</label>
              <!--<v-radio-group v-model="radType" row>
                <v-radio label="Delivery" value="0"></v-radio>
                <v-radio label="Discount" value="4"></v-radio>
                <v-radio label="Sales Term" value="1"></v-radio>
                <v-radio label="Extension Info" value="2"></v-radio>
                <v-radio label="Remark" value="3"></v-radio>
              </v-radio-group>-->
            </v-col>
            <v-col md="4" class="px-1 py-2">
              <v-text-field :label="$t('st_item_nm')" v-model="modelMaster.ITEM_NAME" placeholder=" " clearable dense hide-details />
            </v-col>
          </v-row>
          <!-- Delivery 1 -->                  
          <v-row  align="center" justify="space-between" no-gutters class="clsDelivery" >
            <v-col md="12" class="py-0">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="6" class="px-1 py-0">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="1" class="px-1 py-2" align="right">
                        <v-btn icon tile color="success" @click="onClickLabel('DELI_TO')" dark>
                          <v-icon>mdi-information-outline</v-icon>
                        </v-btn>
                      </v-col>
                      <v-col md="11" class="px-1 py-2" align="left">
                        <v-text-field :label="$t('deli_to_name')" v-model="modelMaster.DELI_TO_NAME" @click:clear="onClearDeliTo"  @dblclick="onClickLabel('DELI_TO')"
                            :placeholder="$t('doubleclick_to_get_data')" readonly clearable dense hide-details />
                      </v-col>
                    </v-row>          
                  </v-col>
                  <v-col md="6" class="px-1 py-0">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="1" class="px-1 py-2" align="right">
                        <v-btn icon tile color="success" @click="onClickLabel('BILL_TO')" dark>
                          <v-icon>mdi-information-outline</v-icon>
                        </v-btn>
                      </v-col>
                      <v-col md="11" class="px-1 py-2" align="left">
                        <v-text-field :label="$t('bill_to_name')"  v-model="modelMaster.BILL_TO_NAME" @click:clear="onClearBillTo"  @dblclick="onClickLabel('BILL_TO')"
                            :placeholder="$t('doubleclick_to_get_data')" readonly clearable dense hide-details />
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="3" class="px-1 py-2">
                    <v-select :label="$t('deli_method')" v-model="modelMaster.DELI_METHOD" :items="dataList.lstDeliMethod" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('DELI_METHOD')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="3" class="px-1 py-2">
                    <v-select :label="$t('deli_term')" v-model="modelMaster.DELI_TERM" :items="dataList.lstDeliTerm" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('DELI_TERM')" persistent-hint dense hide-details/>
                  </v-col> 
                  <v-col md="6" class="px-1 py-2">
                    <v-text-field :label="$t('deli_loc')" v-model="modelMaster.DELI_ADDR"  @click:clear="modelMaster.DELI_ADDR = ''" 
                        placeholder=" " clearable dense hide-details />
                    <!--<v-text-field :label="$t('deli_loc')" v-model="modelMaster.DELI_LOC" @dblclick="openDeliLoc" @click:clear="onClearDeliLoc" 
                        placeholder=" " :readonly="false" clearable dense hide-details />-->
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('ex_nation')" v-model="modelMaster.EX_NATION" :items="dataList.lstExNation" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('EX_NATION')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('dest_nation')" v-model="modelMaster.DEST_NATION" :items="dataList.lstDestNation" item-text="NAME" item-value="CODE"
                        placeholder=" " dblclick="onClickLabel('DEST_NATION')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('ex_port')" v-model="modelMaster.EX_PORT" :items="dataList.lstExport" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('EX_PORT')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('dest_port')" v-model="modelMaster.DEST_PORT" :items="dataList.lstDestPort" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('DEST_PORT')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-text-field :label="$t('vehicle_no')" placeholder=" " clearable dense hide-details v-model="modelMaster.VEHICLE_CODE" />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('factory')" v-model="modelMaster.TLG_PR_FACTORY_PK" :items="dataList.lstFactoryMaster" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="4" class="px-1 py-2">
                    <v-text-field :label="$t('po_num')" placeholder=" " clearable dense hide-details v-model="modelMaster.PO_NO" />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <BaseDatePicker :label="$t('po_dt')" v-model="modelMaster.PO_DATE" today />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <BaseDatePicker :label="$t('etd')" v-model="modelMaster.ETD" />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <BaseDatePicker :label="$t('eta')" v-model="modelMaster.ETA" />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    
                  </v-col>
                </v-row>
            </v-col>
          </v-row>
          <!-- Discount  -->                  
          <v-row  align="center" justify="space-between" no-gutters class="clsDiscount" >
            <v-col md="12" class="py-0">
                <v-row justify="space-between" no-gutters>
                  <v-col md="3" class="pa-1" align="center">
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="12" class="px-1 py-2" align="center">
                          <b>{{$t(modelMaster.DC_TYPE_10)}}</b>
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_1_10" :label="$t('dc_rate_1_10')" suffix="%" type="number" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_1_10" :label="$t('dc_amt_1_10')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_2_10" :label="$t('dc_rate_2_10')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_2_10" :label="$t('dc_amt_2_10')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_3_10" :label="$t('dc_rate_3_10')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_3_10" :label="$t('dc_amt_3_10')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_4_10" :label="$t('dc_rate_4_10')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_4_10" :label="$t('dc_amt_4_10')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                  </v-col>
                  <v-col md="3" class="pa-1" align="center">
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="12" class="px-1 py-2" align="center">
                          <b>{{$t(modelMaster.DC_TYPE_20)}}</b>
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_1_20" :label="$t('dc_rate_1_20')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field  v-model="modelMaster.DC_AMT_1_20" :label="$t('dc_amt_1_20')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field  v-model="modelMaster.RATE_2_20" :label="$t('dc_rate_2_20')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_2_20" :label="$t('dc_amt_2_20')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_3_20" :label="$t('dc_rate_3_20')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_3_20" :label="$t('dc_amt_3_20')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_4_20" :label="$t('dc_rate_4_20')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_4_20" :label="$t('dc_amt_4_20')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                  </v-col>
                  <v-col md="3" class="pa-1" align="center">
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="12" class="px-1 py-2" align="center">
                          <b>{{$t(modelMaster.DC_TYPE_30)}}</b>
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_1_30" :label="$t('dc_rate_1_30')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field  v-model="modelMaster.DC_AMT_1_30" :label="$t('dc_amt_1_30')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_2_30" :label="$t('dc_rate_2_30')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_2_30" :label="$t('dc_amt_2_30')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_3_30" :label="$t('dc_rate_3_30')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_3_30" :label="$t('dc_amt_3_30')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="5" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.RATE_4_30" :label="$t('dc_rate_4_30')" type="number" suffix="%" placeholder=" " dense hide-details  />
                        </v-col>
                        <v-col md="7" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_4_30" :label="$t('dc_amt_4_30')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                  </v-col>
                  <v-col md="3" class="pa-1" align="center" vertical-align="text-top">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="12" class="pa-1 pt-0" align="right">
                        <v-btn icon tile color="success" visibled="false" :disabled="isPopYN||isProcessing" @click="onClickButton('btnAddNewMaster')" :title="$t('btn_applydelireq')">
                          <v-icon>mdi-truck</v-icon>
                        </v-btn>
                      </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="12" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_TT_10" :label="$t('dc_tt_amt_10')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="12" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_TT_20" :label="$t('dc_tt_amt_20')"  type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="12" class="px-1 py-2" align="center">
                          <v-text-field v-model="modelMaster.DC_AMT_TT_30" :label="$t('dc_tt_amt_30')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="12" class="px-1 py-2" align="center">
                          <v-text-field  v-model="modelMaster.DC_AMT_TT_SUM" :label="$t('dc_tt_amt_sum')" type="number" readonly placeholder=" " dense hide-details  />
                        </v-col>
                      </v-row>
                    
                  </v-col>
                </v-row>
            </v-col>
          </v-row>
          <!-- Sales Term  -->
          <v-row align="center" justify="space-between" no-gutters class="clsSales">  
            <v-col md="12" class="py-0">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="4" class="px-1 py-2">
                    <v-select :label="$t('ord_type')" v-model="modelMaster.ORDER_TYPE" :items="dataList.lstOrdType" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('ORD_TYPE')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="4" class="px-1 py-2">
                    <v-select :label="$t('price_type')" v-model="modelMaster.PRICE_TYPE" :items="dataList.lstPriceType" item-text="NAME" item-value="CODE" 
                        placeholder=" " @dblclick="onClickLabel('PRICE_TYPE')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="4" class="px-1 py-2">
                     <v-text-field :label="$t('emp_name')" v-model="modelMaster.EMP_NM" background-color="#CFD8DC"
                        placeholder=" " readonly dense hide-details />
                  </v-col>
                  
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="4" class="px-1 py-2">
                    <v-select :label="$t('pay_method')" v-model="modelMaster.PAY_FORM" :items="dataList.lstPayMethod" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('PAY_METHOD')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="4" class="px-1 py-2">
                    <v-select :label="$t('pay_term')" v-model="modelMaster.PAY_TERM" :items="dataList.lstPayTerm" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('PAY_TERM')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="4" class="px-1 py-2">
                    
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="4" class="px-1 py-2">
                    <v-text-field :label="$t('ord_amt')" v-model="modelMaster.ORD_AMT"  type="number" placeholder=" " clearable dense  hide-details />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                     <v-select :label="$t('disc_rate')" v-model="modelMaster.DISCOUNT_RATE" :items="dataList.lstDiscRate" item-text="CODE" item-value="CODE"
                        placeholder=" " persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-text-field :label="$t('disc_amt')" v-model="modelMaster.DISCOUNT_AMOUNT"  type="number" placeholder=" " clearable dense hide-details />
                  </v-col>
                  <v-col md="4" class="px-1 py-2">
                    <v-text-field clearable dense hide-details :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" placeholder=" "  />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('ccy')" v-model="modelMaster.CCY_UNIT" :items="dataList.lstExRate" item-text="NAME" item-value="CODE"
                        placeholder=" " persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-text-field clearable dense hide-details :label="$t('ex_rate')" v-model="modelMaster.EXCHANGE_RATE" placeholder=" "  />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('tax_rate')" v-model="modelMaster.TAX_RATE" :items="dataList.lstTaxRate" item-text="NAME" item-value="CODE"
                        placeholder=" "  persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-text-field clearable dense hide-details :label="$t('tax_amt')" v-model="modelMaster.TAX_AMT" type="number" placeholder=" "  />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-text-field :label="$t('buy_rep')" v-model="modelMaster.BUY_REP" clearable dense hide-details placeholder=" "  />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-text-field clearable dense hide-details :label="$t('sale_rep')" v-model="modelMaster.SALE_REP" placeholder=" "  />
                  </v-col>
                </v-row>
            </v-col>                                              
          </v-row>
          <!-- Extension Info  -->
          <v-row align="center" justify="space-between" no-gutters class="clsExtension" >  
            <v-col md="12" class="pa-0">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('priority')" v-model="modelMaster.ORD_PRIORITY" :items="dataList.lstPriority" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('PRIORITY')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <v-select :label="$t('prod_type')" v-model="modelMaster.PRO" :items="dataList.SALE_TYPE" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('PROD_TYPE')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="2" class="px-1 py-2" align="right">
                    <v-select :label="$t('stock_type')" v-model="modelMaster.STOCK_TYPE" :items="dataList.lstStockType" item-text="NAME" item-value="CODE"
                        placeholder=" " @dblclick="onClickLabel('STOCK_TYPE')" persistent-hint dense hide-details/>
                  </v-col>
                  <v-col md="4" class="px-1 py-2" align="right">
                    <v-text-field :label="$t('contract_no')" v-model="modelMaster.CONTRACT_NO" clearable dense hide-details placeholder=" "  />
                  </v-col>
                  <v-col md="2" class="px-1 py-2">
                    <BaseDatePicker :label="$t('contract_dt')" v-model="modelMaster.CONTRACT_DATE" />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>  
                  <v-col md="4" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('remark_1')" rows="4" clearable dense hide-details placeholder=" "  />                
                  </v-col>
                  <v-col md="4" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT02" :label="$t('remark_2')" rows="4" clearable dense hide-details placeholder=" "  />                
                  </v-col>
                  <v-col md="4" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT03" :label="$t('remark_3')" rows="4" clearable dense hide-details placeholder=" "  />                
                  </v-col>
                </v-row>
            </v-col>                        
          </v-row>                  
          <!-- Remark  -->
          <v-row align="center" justify="space-between" no-gutters class="clsRemark"  > 
            <v-col md="12" class="px-1 py-2">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="3" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT05" :label="$t('remark_5')" rows="2" clearable dense hide-details placeholder=" "  />                     
                  </v-col>
                  <v-col md="3" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT06" :label="$t('remark_6')" rows="2" clearable dense hide-details placeholder=" "  />
                  </v-col>
                  <v-col md="3" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT07" :label="$t('remark_7')" rows="2" clearable dense hide-details placeholder=" "  />
                  </v-col>
                  <v-col md="3" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT08" :label="$t('remark_8')" rows="2" clearable dense hide-details placeholder=" "  />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="3" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT09" :label="$t('remark_9')" rows="2" clearable dense hide-details placeholder=" "  />
                  </v-col>
                  <v-col md="3" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT10" :label="$t('remark_10')" rows="2" clearable dense hide-details placeholder=" "  />
                  </v-col>
                  <v-col md="3" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT11" :label="$t('remark_11')" rows="2" clearable dense hide-details placeholder=" "  />
                  </v-col>
                  <v-col md="3" class="px-1 py-2" >
                    <v-textarea v-model="modelMaster.ATT12" :label="$t('remark_12')" rows="2" clearable dense hide-details placeholder=" "  />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters >  
                  <v-col md="4" class="py-1">
                    <v-textarea v-model="modelMaster.PRODUCTION_MARKS" :label="$t('prod_remarks')" rows="3" clearable dense hide-details placeholder=" "  />
                  </v-col>    
                  <v-col md="4" class="py-1">
                    <v-textarea v-model="modelMaster.MARKING_MARKS" :label="$t('marking_remarks')" rows="3" clearable dense hide-details placeholder=" "  />
                  </v-col>  
                  <v-col md="4" class="py-1">
                    <v-textarea v-model="modelMaster.FINISHING_MARKS" :label="$t('finishing_remarks')" rows="3" clearable dense hide-details placeholder=" "  />
                  </v-col>                    
                </v-row>      
                <v-row align="center" justify="space-between" no-gutters>  
                  <v-col md="6" class="py-1">
                    <v-textarea v-model="modelMaster.PACKING_MARKS" :label="$t('packing_remarks')" rows="3" clearable dense hide-details placeholder=" "  />
                  </v-col>    
                  <v-col md="6" class="py-1">
                    <v-textarea v-model="modelMaster.SHIPPING_MARKS" :label="$t('shipping_remarks')" rows="3" clearable dense hide-details  placeholder=" " />
                  </v-col>                         
                </v-row>
            </v-col>       
          </v-row>               
            
          <v-row align="center" justify="space-between" no-gutters class="clsDetail" >  
            <v-tabs center-active color="red" class="py-0">
              <v-tab key="0">{{$t('tab_finish_goods')}}</v-tab>
              <v-tab key="1">{{$t('tab_service')}}</v-tab>
              <v-tab-item key="0">
                <v-row align="center">  
                  <v-col md="1" class="px-1 py-0">
                    <v-btn icon tile color="success" @click="isShowColFinishGoods = !isShowColFinishGoods" :title="$t('btn_show_all_column')">
                      <v-icon>{{ isShowColFinishGoods ? 'mdi-eye' : 'mdi-eye-off' }} </v-icon>
                    </v-btn>
                  </v-col>
                  <v-col md="3" class="py-0" align="left">
                    <v-btn icon tile color="#F57F17" dark @click="onClickButton('btnSOItemPrice')" :disabled="isPopYN||isProcessing"  :title="$t('btn_soitemprice')">
                       <v-icon>mdi-tag-outline</v-icon>
                    </v-btn>
                    <v-btn icon tile color="#E57373" @click="onClickButton('btnFreeItem')" :disabled="isPopYN||isProcessing" v-show="false" :title="$t('btn_freeitem')">
                      <v-icon>mdi-package-variant-closed</v-icon>
                    </v-btn>
                  </v-col>
                  <v-col md="2" class="py-0" align="center">
                    {{$t('item')}} {{dsGrdFinishGood.length}}          
                  </v-col>      
                  <v-col md="2" class="py-0">
                    {{$t('qty')}} {{txtQty}}
                  </v-col>   
                  <v-col  md="4" class="py-0" align="right">                           
                    <v-btn icon tile color="success" dark @click="onClickButton('btnSaveFinishGood')" :disabled="isPopYN||isProcessing"  :title="$t('btn_save')">
                      <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                    <v-btn icon tile color="error" dark @click="onClickButton('btnDelFinishGood')" :disabled="isPopYN||isProcessing"  :title="$t('btn_del')">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                  </v-col> 
                </v-row> 
                <v-row>
                  <v-col md="12" class="py-1">
                    <DxDataGrid ref="refGrdFinishGood" :data-source="dsGrdFinishGood" :height="heightGridDetail" 
                        column-resizing-mode="widget" :no-data-text="$t('no_data', 'common')"
                      :allow-column-resizing="true" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true"  :column-auto-width="true"
                      :onCellPrepared="onCellPrepared" @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated"
                      :onCellClick="onCellClickGrdFinishGood" >            
                      <DxPaging v-if="dsGrdFinishGood.length < 500" :page-size="dsGrdFinishGood.length" />
                      <DxScrolling v-else mode="infinite" />
                      <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                      <DxColumn data-field="TLG_CO_SALEORDER_M_PK" :allow-editing="false" :visible="false" />

                      <DxColumn data-field="SO_ITEM_NO"  :caption="$t('grd2_so_item_no')" 
                                  dataType="string" :allow-editing="true" width="120" css-class="cell-align-center"/>
                      <DxColumn data-field="SEQ"  :caption="$t('grd2_seq')" 
                                  dataType="string" :allow-editing="true" width="60" css-class="cell-align-center"/>
                      <DxColumn data-field="TLG_KL_RF_DESIGN_MAP_PK" :allow-editing="false" :visible="false" />
                      
                      <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false"/>
                      <DxColumn data-field="ITEM_CODE" :caption="$t('grd2_item_cd')" 
                                  dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                      <DxColumn data-field="ERP_ITEM_CODE" :caption="$t('grd2_ref_item_nm')" :visible="false"
                                  dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                      <DxColumn data-field="ITEM_NAME" :caption="$t('grd2_item_nm')" 
                                  dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                      <DxColumn data-field="CUST_ITEM_NM" :caption="$t('grd2_cust_item_nm')" :visible="isShowColFinishGoods"
                                  dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                      <DxColumn data-field="ST_UOM" :caption="$t('grd2_item_uom')" 
                                  dataType="string" :allow-editing="false" width="80" css-class="cell-align-center"/>
                      <DxColumn data-field="ST_ORD_QTY" :caption="$t('grd2_item_qty')" 
                                  dataType="number" :format="this.formatNumber.ST_QTY" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF_UNIT_PRICE" :caption="$t('grd2_ref_unit_price')" 
                                  dataType="number" :format="this.formatNumber.ORD_UNIT_PRICE" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="ORD_UOM" :caption="$t('grd2_ord_uom')" 
                                  dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                      <DxColumn data-field="ORD_UNIT" :caption="$t('grd2_ord_unit')" :visible="false"
                                  dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                      <DxColumn data-field="ORD_MIN_QTY" :caption="$t('grd2_ord_min_qty')" 
                                  dataType="number" :format="this.formatNumber.ORD_QTY" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="ORD_QTY" :caption="$t('grd2_ord_qty')" 
                                  dataType="number" :format="this.formatNumber.ORD_QTY" :allow-editing="true" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="UNIT_PRICE" :caption="$t('grd2_ord_unit_price')" 
                                  dataType="number" :format="this.formatNumber.ORD_UNIT_PRICE" :allow-editing="true" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="LOT_UNIT" :caption="$t('grd2_lot_unit')" :visible="isShowColFinishGoods"
                                  dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                      <DxColumn data-field="LOT_QTY" :caption="$t('grd2_lot_qty')" :visible="isShowColFinishGoods"
                                  dataType="number" :format="this.formatNumber.LOT_QTY" :allow-editing="true" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="LOT_UOM" :caption="$t('grd2_uom')" :visible="isShowColFinishGoods"
                                  dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                      <DxColumn data-field="ITEM_AMT" :caption="$t('grd2_item_amt')" 
                                  dataType="number" :format="this.formatNumber.ITEM_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>
                      
                      <DxColumn data-field="DC_RATE_1" :caption="$t('grd2_dc_rate_1')" :visible="isShowColFinishGoods"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="DC_AMT_1" :caption="$t('grd2_dc_amt_1')" :visible="isShowColFinishGoods"
                                  dataType="number" :format="this.formatNumber.ITEM_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>
                      <DxColumn data-field="DC_RATE_2" :caption="$t('grd2_dc_rate_2')" :visible="isShowColFinishGoods"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="DC_AMT_2" :caption="$t('grd2_dc_amt_2')" :visible="isShowColFinishGoods"
                                  dataType="number" :format="this.formatNumber.ITEM_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>
                      <DxColumn data-field="DC_RATE_3" :caption="$t('grd2_dc_rate_3')" :visible="isShowColFinishGoods"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="DC_AMT_3" :caption="$t('grd2_dc_amt_3')" :visible="isShowColFinishGoods"
                                  dataType="number" :format="this.formatNumber.ITEM_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>
                      <DxColumn data-field="DC_RATE_4" :caption="$t('grd2_dc_rate_4')" :visible="isShowColFinishGoods"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="DC_AMT_4" :caption="$t('grd2_dc_amt_4')" :visible="isShowColFinishGoods"
                                  dataType="number" :format="this.formatNumber.ITEM_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>
                      <DxColumn data-field="DC_AMT_TT" :caption="$t('grd2_dc_amt_tt')" 
                                  dataType="number" :format="this.formatNumber.ITEM_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>

                      <DxColumn data-field="DC_AMT" :caption="$t('grd2_dc_amt')" :visible="false"
                                  dataType="number" :format="this.formatNumber.ITEM_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>

                      <DxColumn data-field="VAT_AMT" :caption="$t('grd2_vat_amt')" :visible="isShowColFinishGoods"
                                  dataType="number" :format="this.formatNumber.TAX_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>
                      <DxColumn data-field="TOTAL_AMT" :caption="$t('grd2_total_amt')"
                                  dataType="number" :format="this.formatNumber.TOTAL_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>

                      <DxColumn data-field="SALE_UNIT_PRICE" :caption="$t('grd2_sale_u_price')" :visible="false"
                                  dataType="number" :format="this.formatNumber.ORD_UNIT_PRICE" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="SALE_AMT" :caption="$t('grd2_sale_amt')" :visible="false"
                                  dataType="number" :format="this.formatNumber.TOTAL_AMT" :allow-editing="false" width="100" css-class="cell-align-right"/>
                      <DxColumn data-field="ITEM_ETD" :caption="$t('grd2_etd')" 
                                  data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                      <DxColumn data-field="ITEM_ETA" :caption="$t('grd2_eta')" 
                                  data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                      <DxColumn data-field="DESCRIPTION" :caption="$t('grd2_description')" 
                                  dataType="string" :allow-editing="true" width="150" css-class="cell-align-left"/>

                      <DxColumn data-field="ITEM_TYPE" :caption="$t('grd2_item_type')" :visible="false"
                                  dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                      <DxColumn data-field="REF01_UOM" :caption="$t('grd2_ref01_uom')" :visible="false"
                                  dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                      <DxColumn data-field="REF01_RATE" :caption="$t('grd2_ref01_rate')" :visible="false"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF01_UNIT_PRICE" :caption="$t('grd2_ref01_u_price')" :visible="false"
                                  dataType="number" :format="this.formatNumber.ORD_UNIT_PRICE" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF01_QTY" :caption="$t('grd2_ref01_qty')" :visible="false"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF02_UOM" :caption="$t('grd2_ref02_uom')" :visible="false"
                                  dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                      <DxColumn data-field="REF02_RATE" :caption="$t('grd2_ref02_rate')" :visible="false"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF02_UNIT_PRICE" :caption="$t('grd2_ref02_u_price')" :visible="false"
                                  dataType="number" :format="this.formatNumber.ORD_UNIT_PRICE" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF02_QTY" :caption="$t('grd2_ref02_qty')" :visible="false"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF03_UOM" :caption="$t('grd2_ref03_uom')" :visible="false"
                                  dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                      <DxColumn data-field="REF03_RATE" :caption="$t('grd2_ref03_rate')" :visible="false"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF03_UNIT_PRICE" :caption="$t('grd2_ref03_u_price')" :visible="false"
                                  dataType="number" :format="this.formatNumber.ORD_UNIT_PRICE" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="REF03_QTY" :caption="$t('grd2_ref03_qty')" :visible="false"
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                      <DxColumn data-field="PRICE_TYPE" :visible="false"
                                  dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                      <DxColumn data-field="UNIT_PRICE_05" :visible="false"
                                  dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                      <DxEditing mode="cell" :allow-updating="isEnabled" startEditAction="dblClick" />
                      <DxSelection mode="multiple" show-check-boxes-mode="none" />
                      <DxKeyboardNavigation :edit-on-key-press="true" />
                    </DxDataGrid>
                  </v-col>
                </v-row>                  
              </v-tab-item>     
              <v-tab-item key="1" >
                <v-row>  
                  <v-col md="8" class="py-0"> 
                  </v-col>   
                  <v-col  md="4" class="py-0" align="right">
                    <v-btn icon tile color="success" dark  @click="onClickButton('btnAddService')" :disabled="isPopYN||isProcessing" v-show="isEnabled" :title="$t('btn_adddetail')">
                      <v-icon>mdi-plus-thick</v-icon>
                    </v-btn>             
                    <v-btn icon  tile color="success" dark @click="onClickButton('btnSaveService')" :disabled="isPopYN||isProcessing" v-show="isEnabled" :title="$t('btn_save')">
                      <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                    <v-btn icon tile color="error" dark @click="onClickButton('btnDelService')" :disabled="isPopYN||isProcessing" v-show="isEnabled" :title="$t('btn_del')">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                  </v-col> 
                </v-row> 
                  <v-row>
                    <v-col md="12" class="py-1">
                      <DxDataGrid ref="refGrdService" :data-source="dsGrdService" :height="heightGridDetail"
                        column-resizing-mode="widget" :no-data-text="$t('no_data', 'common')"
                        :allow-column-resizing="true" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :column-auto-width="true"
                        @init-new-row="initNewRowService" @row-inserted="rowInsertedService" @row-updated="checkUpdatedService">
                        <DxPaging :enabled="false" />             
                        <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="TLG_CO_SALEORDER_M_PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="SO_ITEM_NO"  :caption="$t('grd3_so_item_no')" 
                                  dataType="string" :allow-editing="true" width="120" css-class="cell-align-center"/>
                        <DxColumn data-field="SEQ_NUM"  :caption="$t('grd3_seq')" 
                                  dataType="string" :allow-editing="true" width="60" css-class="cell-align-center"/>
                        <DxColumn data-field="REF_NO" :caption="$t('grd3_ref_no')" 
                                    dataType="string" :allow-editing="true" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="ITEM_CODE" :caption="$t('grd3_item_cd')" 
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="ITEM_NAME" :caption="$t('grd3_item_nm')" 
                                    dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                        <DxColumn data-field="CUST_ITEM_NAME" :caption="$t('grd3_cust_item_nm')" 
                                    dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                        <DxColumn data-field="ORD_QTY" :caption="$t('grd3_ord_qty')"
                                    dataType="number" format="###,###,###" :allow-editing="true" width="120" css-class="cell-align-right"/>
                        <DxColumn data-field="ORD_UOM" :caption="$t('grd3_uom')" 
                                    dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                        <DxColumn data-field="UNIT_PRICE" :caption="$t('grd3_u_price')" 
                                    dataType="number" format="###,###,###" :allow-editing="true" width="120" css-class="cell-align-right"/>
                        <DxColumn data-field="ITEM_AMOUNT" :caption="$t('grd3_item_amt')" 
                                    dataType="number" format="###,###,###" :allow-editing="true" width="120" css-class="cell-align-right"/>
                        
                        <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                        <DxSelection mode="multiple" show-check-boxes-mode="none" />
                      </DxDataGrid>
                    </v-col>
                  </v-row>                  
                </v-tab-item>     
              </v-tabs> 
            </v-row>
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
                <v-card  class="pa-1" outlined tile>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col class="px-1 py-2" md="8">
                      <v-select v-model="modelSearch.REPORT" :items="dataList.lstReport" item-text="CODEDESC" item-value="CODEKEY"
                          placeholder=" " :label="$t('report')" persistent-hint dense hide-details />
                    </v-col>
                    <v-col class="px-1 py-2" md="4">
                      <v-btn icon tile color="success" :disabled="isProcessing"  @click="onClickButton('btnPrint')" dark>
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
    <so-item-price-dialog ref="refSOItemPriceDialog"  @callBackData="callBackSOItemPrice" />
    <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
    <billto-dialog ref="billtoDialog" @callBackData="mappingBillTo" />
    <deli-loc-dialog ref="delilocdialog" @returnPartnerLocInfo="mappingDeliLoc" />
    <employee-dialog ref="employeeDialog" @callBackData="mappingEmp" />
    <alert-dialog ref="alertDialog" />
    <logistic-code-dialog ref="refLogisticCode"  @callBackData="callBackLogisticCode" />
    <free-item-dialog ref="refFreeItemDialog"  @callBackData="callBackFreeItem" />
    <free-item-dialog ref="refFreeItemServiceDialog"  @callBackData="callBackFreeItemService" />
    <delete-confirm-dialog ref="refDeleteConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete('DETAIL')" />
    <delete-confirm-dialog ref="refDelServiceConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete('DETAIL_SERVICE')" />
    <delete-confirm-dialog ref="refDeleteMasterConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete('MASTER')" />
    <submit-dialog ref="refSubmitConfirm"  @onConfirm="onSubmit()" />
  </v-container>  
</template> 
 
<script>
import DatePicker from '@/components/control/DatePicker';
import PartnerDialog from '@/components/dialog/PartnerDialog';
import PartnerLocDialog from '@/components/dialog/PartnerLocDialog';
import EmployeeDialog from '@/components/dialog/EmployeeDialog';
import AlertDialog from '@/components/dialog/AlertDialog'
import LogisticCodeDialog from '@/components/dialog/LogisticCodeDialog'
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import SOItemPrice from '@/components/part/20/10/2010020_so_item_price'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
export default {
  layout: 'default',
  middleware: 'user',

  components: {     
    'date-picker': DatePicker,
    'partner-dialog' : PartnerDialog,
    'billto-dialog' : PartnerDialog,
    'deli-loc-dialog' :PartnerLocDialog,
    'employee-dialog' :EmployeeDialog,
    'alert-dialog': AlertDialog,
    'logistic-code-dialog': LogisticCodeDialog,
    'free-item-dialog': FreeItemDialog,
    'so-item-price-dialog': SOItemPrice,
    'delete-confirm-dialog': ConfirmDialog,
    'submit-dialog': ConfirmDialog,
  },

  data: () => ({
    radType:'',
    submitType: '',

    visibleDetail: {REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, TOTAL_AMT: false,
                    DC_RATE_1: false, DC_RATE_2: false, DC_RATE_3: false, DC_RATE_4: false, 
                    DC_AMT_1: false, DC_AMT_2: false, DC_AMT_3: false, DC_AMT_4: false, DC_AMT_TT: false},

    modelSearch: { FROM_DT: "", TO_DT: "", SLIP_NO: "", SEARCH_NO: "", STATUS: "", USER_YN: "Y", FACTORY: "", REPORT: ""},

    modelMaster: { ACTION: "", PK: "", ORDER_DT: "", SLIP_NO: "", STATUS: "", TLG_IT_STITEM_PK: "", ITEM_CODE: "", ITEM_NAME: "", BILL_TO_PK: "", 
                  BILL_TO_ID: "", BILL_TO_NAME: "", DELI_TO_PK: "", DELI_TO_ID: "", DELI_TO_NAME: "", DELI_METHOD: "", DELI_TERM: "", DELI_LOC_PK: "", DELI_LOC: "",
                  EX_NATION: "", DEST_NATION: "", PO_NO: "", EX_PORT: "", DEST_PORT: "", PO_DATE: "", ORDER_TYPE: "", PRICE_TYPE: "", PAY_FORM: "", PAY_TERM: "",
                  EMP_PK: "", EMP_NM: "", ORD_AMT: 0, TAX_AMT: 0, TOTAL_AMT: 0, TAX_RATE: 0, CCY_UNIT: "", EXCHANGE_RATE: 1, SALE_REP: 0,
                  BUY_REP: 0, ORD_PRIORITY: "", SALE_TYPE: "", STOCK_TYPE: "", DESCRIPTION: "", ATT01: "", ATT02: "", CONTRACT_NO: "", CONTRACT_DATE: "", ATT05: "",
                  ATT06: "", ATT07: "", ATT08: "", ATT09: "", ATT10: "", ATT11: "", ATT12: "", ETD: "", ETA: "", DISCOUNT_AMOUNT: "", DISCOUNT_RATE: "",
                  PRODUCTION_MARKS: "",MARKING_MARKS: "",FINISHING_MARKS: "",PACKING_MARKS: "",SHIPPING_MARKS: "",TLG_PR_FACTORY_PK: "",
                  DELI_ADDR: "", VEHICLE_CODE: "", DC_TYPE_10: "Type 10", RATE_1_10: 0, RATE_2_10: 0, RATE_3_10: 0, RATE_4_10: 0, DC_AMT_1_10: 0, DC_AMT_1_10: 0,
                  DC_AMT_1_10: 0, DC_AMT_2_10: 0, DC_AMT_3_10: 0, DC_AMT_4_10: 0, DC_AMT_TT_10: 0, DC_TYPE_20: "Type 20", RATE_1_20: 0, RATE_2_20: 0, RATE_3_20: 0,
                  RATE_4_20: 0, DC_AMT_1_20: 0, DC_AMT_2_20: 0, DC_AMT_3_20: 0, DC_AMT_4_20: 0, DC_AMT_TT_20: 0, DC_TYPE_30: "Type 30", RATE_1_30: 0, RATE_2_30: 0, RATE_3_30: 0,
                  RATE_4_30: 0, DC_AMT_1_30: 0, DC_AMT_2_30: 0, DC_AMT_3_30: 0, DC_AMT_4_30: 0, DC_AMT_TT_30: 0, DC_AMT_TT_SUM: 0},


    dataList: {lstFactory: [], lstStockType:[], lstProType:[],lstPriority:[],lstDiscRate:[],lstTaxRate:[],lstExRate:[],lstPayTerm:[],
              lstPayMethod:[], lstPriceType:[],lstOrdType:[],lstDestPort:[],lstExport:[], lstFactoryMaster:[], lstDestNation:[], lstExNation:[],
              lstDeliTerm:[], lstDeliMethod:[], lstStatus:[], lstReport: []},
    dsGrdSearch: [],
    dsGrdFinishGood:[],
    dsGrdService:[],
    txtQty: 0,
    isShowSOItemPriceDialog: false,
    isShowLeft:true,
    cols_right:9,
    cols_left:3,
    isPopYN:false,
    isEnabled: true,
    isShowColFinishGoods: false,
    isShowReportDialog: false,

    formatNumber: { ORD_QTY: "###,###,###", ORD_UNIT_PRICE: "###,###,###", ITEM_AMT: "###,###,###", TAX_AMT: "###,###,###", TOTAL_AMT: "###,###,###",
                    ST_QTY: "###,###,###", ORD_UNIT: "###,###,###", LOT_UNIT: "###,###,###", LOT_QTY: "###,###,###", DISCOUNT_QTY: "###,###,###", 
                    MASK_ORD_QTY: "###,###,###", MASK_UNIT_PRICE: "###,###,###", MASK_ITEM_AMT: "###,###,###", MASK_TAX_AMT: "###,###,###", 
                    MASK_TOTAL_AMT: "###,###,###", MASK_ST_QTY: "###,###,###", MASK_ORD_UNIT: "###,###,###", MASK_LOT_UNIT: "###,###,###", 
                    MASK_LOT_QTY: "###,###,###", MASK_DISCOUNT_AMT: "###,###,###"},
  }),
 
  computed: {
    user() { return this.$store.getters["auth/user"] },
    heightGridLeft() { return this.windowHeight-340 },
    heightGridDetail() { return this.windowHeight-485 + (this.radType == '4' ? -50:0)},
    heightGridSOItemPriceSearch() { return this.windowHeight-700 },
    heightGridSOItemPriceSelected() { return this.windowHeight-700 },
  },
  mounted() {    
    this.getListCodes();
    let today = new Date();
    this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.EMP_NM = this.user.EMP_ID+" - "+ this.user.USER_NAME;
  },
  created() {       
    let today = new Date();
    this.lstCompany = this.user.TCO_COMPANY_PK;
    this.radType = "0";
    this.modelMaster.DC_TYPE_10 = this.$t("type_10");
    this.modelMaster.DC_TYPE_20 = this.$t("type_20");
    this.modelMaster.DC_TYPE_30 = this.$t("type_30");
  },
  watch: {
     radType(value)
     {       
       this.onShowMaster(value)
     },
     "modelMaster.DELI_TO_PK"(val){
       //this.DSO_GRD_2010020_5("select");
     }
   },
  methods: {
    
    async getListCodes() {
      this.LG_LST_2010020(["FACTORY",this.user.TCO_COMPANY_PK, this.user.PK]);
      this.LG_LST_2010020(["REPORT",this.user.TCO_COMPANY_PK, this.user.PK]);
      let lstCommoncode = await this._getCommonCode2( ['LG2010020','LGCM0250','LGCM0260','LGCM0210','IEBS0020','LGCM0220',
                                                      'IEBS0021','LGSA1020','LGCM0130','LGCM0110','LGCM0120', 'LG201002A',
                                                      'LGCM0100','LGSA1060','LGSA1040','LGSA1030','LGSA1050'],  this.user.TCO_COMPANY_PK  );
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
      this.dataList.lstDiscRate = lstCommoncode[16];
      this.dataList.lstStockType = lstCommoncode[17];

      /*this.dataList.lstStatus = await this._getCommonCode( 'LG2010020',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDeliMethod = await this._getCommonCode( 'LGCM0250',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDeliTerm = await this._getCommonCode( 'LGCM0260',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstExNation = await this._getCommonCode( 'LGCM0210',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstExport = await this._getCommonCode( 'IEBS0020',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDestNation = await this._getCommonCode( 'LGCM0220',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDestPort = await this._getCommonCode( 'IEBS0021',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstOrdType = await this._getCommonCode( 'LGSA1020',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPriceType = await this._getCommonCode( 'LGCM0130',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPayMethod = await this._getCommonCode( 'LGCM0110',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPayTerm = await this._getCommonCode( 'LGCM0120',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstTaxRate = await this._getCommonCode( 'LG201002A',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstExRate = await this._getCommonCode( 'LGCM0100',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDiscRate = await this._getCommonCode( 'LGSA1060',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPriority = await this._getCommonCode( 'LGSA1040',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstProType = await this._getCommonCode( 'LGSA1030',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstStockType = await this._getCommonCode( 'LGSA1050',  this.user.TCO_COMPANY_PK  );*/
    },
    resetInputData(){
      let oldFactory = this.modelMaster.TLG_PR_FACTORY_PK;
      this.modelMaster = { ACTION: "", PK: "", ORDER_DT: "", SLIP_NO: "", STATUS: "", TLG_IT_STITEM_PK: "", ITEM_CODE: "", ITEM_NAME: "", BILL_TO_PK: "", 
                  BILL_TO_ID: "", BILL_TO_NAME: "", DELI_TO_PK: "", DELI_TO_ID: "", DELI_TO_NAME: "", DELI_METHOD: "", DELI_TERM: "", DELI_LOC_PK: "", DELI_LOC: "",
                  EX_NATION: "", DEST_NATION: "", PO_NO: "", EX_PORT: "", DEST_PORT: "", PO_DATE: "", ORDER_TYPE: "", PRICE_TYPE: "", PAY_FORM: "", PAY_TERM: "",
                  EMP_PK: "", EMP_NM: "", ORD_AMT: 0, TAX_AMT: 0, TOTAL_AMT: 0, TAX_RATE: 0, CCY_UNIT: "", EXCHANGE_RATE: 1, SALE_REP: 0,
                  BUY_REP: 0, ORD_PRIORITY: "", SALE_TYPE: "", STOCK_TYPE: "", DESCRIPTION: "", ATT01: "", ATT02: "", CONTRACT_NO: "", CONTRACT_DATE: "", ATT05: "",
                  ATT06: "", ATT07: "", ATT08: "", ATT09: "", ATT10: "", ATT11: "", ATT12: "", ETD: "", ETA: "", DISCOUNT_AMOUNT: "", DISCOUNT_RATE: "",
                  PRODUCTION_MARKS: "",MARKING_MARKS: "",FINISHING_MARKS: "",PACKING_MARKS: "",SHIPPING_MARKS: "",TLG_PR_FACTORY_PK: "",
                  DELI_ADDR: "", VEHICLE_CODE: "", DC_TYPE_10: this.$t("type_10"), RATE_1_10: 0, RATE_2_10: 0, RATE_3_10: 0, RATE_4_10: 0, DC_AMT_1_10: 0, DC_AMT_1_10: 0,
                  DC_AMT_1_10: 0, DC_AMT_2_10: 0, DC_AMT_3_10: 0, DC_AMT_4_10: 0, DC_AMT_TT_10: 0, DC_TYPE_20: this.$t("type_20"), RATE_1_20: 0, RATE_2_20: 0, RATE_3_20: 0,
                  RATE_4_20: 0, DC_AMT_1_20: 0, DC_AMT_2_20: 0, DC_AMT_3_20: 0, DC_AMT_4_20: 0, DC_AMT_TT_20: 0, DC_TYPE_30: this.$t("type_30"), RATE_1_30: 0, RATE_2_30: 0, RATE_3_30: 0,
                  RATE_4_30: 0, DC_AMT_1_30: 0, DC_AMT_2_30: 0, DC_AMT_3_30: 0, DC_AMT_4_30: 0, DC_AMT_TT_30: 0, DC_AMT_TT_SUM: 0};
     
      this.modelMaster.TLG_PR_FACTORY_PK = oldFactory; 
      this.modelMaster.ORDER_DT = this._CurrentDate('');
      this.modelMaster.ETD = this._CurrentDate('');
      this.modelMaster.ETA = this._CurrentDate('');

      this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_NM = this.user.EMP_ID+" - "+ this.user.USER_NAME;

      this.dsGrdFinishGood = [];
      this.dsGrdService = [];
    },
    onShowMaster(value)
    {
      $(".clsDelivery").hide()
      $(".clsSales").hide()
      $(".clsExtension").hide()
      $(".clsRemark").hide()
      $(".clsDiscount").hide()
      $(".clsDetail").show()
      switch(value)
      {
        case "0" :        
           $(".clsDelivery").show() ;break;
        case "1" : $(".clsSales").show() ;break;
        case "2" : $(".clsExtension").show() ;break;
        case "3" : 
          $(".clsRemark").show(); 
          $(".clsDetail").hide();        
        break;
        case "4" :        
           $(".clsDiscount").show() ;break;
      }
    },
    OnRowPrepared(e)
    {          
      if (e.rowType === "data")  
      {                
        switch(e.data.STATUS)
        {
          case '00':
            e.rowElement.style.color = 'red'
            e.rowElement.style.backgroundColor = 'white'
            break;
          case '10':
            e.rowElement.style.color = 'red'
            e.rowElement.style.backgroundColor = 'white'
            break;
          case '20':
            e.rowElement.style.backgroundColor = '#e2efda'
            break;
          case '30':
            e.rowElement.style.backgroundColor = '#ffff00'
            break;
          case '40':
            e.rowElement.style.backgroundColor = '#f2f2f2'
            break;
                   
        }  
      }                                    
    },
    onShowLeft()    
    { 
      if(this.isShowLeft)
      {
        $(".clsLeft").hide()      
        this.isShowLeft = false
        this.cols_right = 12
      }
      else 
      {
        $(".clsLeft").show()
        this.isShowLeft = true      
        if(this.windowWidth >1919) {
            this.cols_left = 3
            this.cols_right = 9
        }
        else
        {
          this.cols_left = 4
          this.cols_right = 8

        }
      }
    
    },
    mappingPartner(item) {      
      if(item){    
        this.modelMaster.DELI_TO_PK = item.PK;
        this.modelMaster.DELI_TO_ID = item.PARTNER_ID;
        this.modelMaster.DELI_TO_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;

        if(!this._hasValue(this.modelMaster.BILL_TO_PK)){
          this.modelMaster.BILL_TO_PK = item.PK;
          this.modelMaster.BILL_TO_ID = item.PARTNER_ID;
          this.modelMaster.BILL_TO_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;
          this.DSO_GRD_2010020_3("select");
        }
      }
    },
    
    onClearDeliTo()
    {
      this.modelMaster.DELI_TO_PK = '';
      this.modelMaster.DELI_TO_ID = '';
      this.modelMaster.DELI_TO_NAME = '';
    },
    mappingBillTo(item) {  
      if(item){          
        this.modelMaster.BILL_TO_PK = item.PK;
        this.modelMaster.BILL_TO_ID = item.PARTNER_ID;
        this.modelMaster.BILL_TO_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;

        this.DSO_GRD_2010020_3("select");
      }
    },

    onClearBillTo()
    {
      this.modelMaster.BILL_TO_PK = "";
      this.modelMaster.BILL_TO_ID = "";
      this.modelMaster.BILL_TO_NAME = "";
    },
    openDeliLoc() {          
      this.$refs.delilocdialog.dialogIsShow = true
      this.$refs.delilocdialog.selectedCompany = this.user.TCO_COMPANY_PK           
      this.$refs.delilocdialog.partnerPK = this.deli_to_m_pk 

    },
    mappingDeliLoc(item) {    
      if(item){        
        this.modelMaster.DELI_LOC_PK = item.PK;
        this.modelMaster.DELI_LOC = item.LOC_NM;
      }
    },

    onClearDeliLoc()
    {
      this.modelMaster.DELI_LOC_PK = "";
      this.modelMaster.DELI_LOC = "";
    },     
        

    openEmployeeDialog() {       
      this.$refs.employeeDialog.dialogIsShow = true
    },   

    onClearEmployee()
    {
      this.modelMaster.EMP_PK = '';
      this.modelMaster.EMP_NM = '';
    },
    mappingEmp(item) {    
      if(item){  
        this.modelMaster.EMP_PK = item.PK;
        this.modelMaster.EMP_NM = item.EMP_ID+" - "+item.FULL_NAME;
      }
    },
    callBackSOItemPrice(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = "";
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO+""+((this.dsGrdFinishGood.length+1)+"").padStart(2, '0');
          insertRow.SEQ = (this.dsGrdFinishGood.length+1);
          insertRow.TLG_KL_RF_DESIGN_MAP_PK = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ERP_ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = "";
          insertRow.ST_UOM = item.ORD_UOM;
          insertRow.ST_ORD_QTY = 0;
          insertRow.REF_UNIT_PRICE = "";
          insertRow.ORD_UOM = item.ORD_UOM;
          insertRow.ORD_MIN_QTY = item.ORD_MIN_QTY;
          insertRow.ORD_QTY = 0;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.LOT_UNIT = "";
          insertRow.LOT_QTY = "";
          insertRow.LOT_UOM = "";
          insertRow.ITEM_AMT = 0;
          insertRow.DC_RATE_1 = 0;
          insertRow.DC_AMT_1 = 0;
          insertRow.DC_RATE_2 = 0;
          insertRow.DC_AMT_2 = 0;
          insertRow.DC_RATE_3 = 0;
          insertRow.DC_AMT_3 = 0;
          insertRow.DC_RATE_4 = 0;
          insertRow.DC_AMT_4 = 0;
          insertRow.DC_AMT_TT = 0;
          insertRow.DC_AMT = 0;
          insertRow.VAT_AMT = 0;
          insertRow.TOTAL_AMT = 0;
          insertRow.SALE_UNIT_PRICE = item.UNIT_PRICE;
          insertRow.SALE_AMT = 0;
          insertRow.ITEM_ETD = this.modelMaster.ETD.replace(/-/g,"");
          insertRow.ITEM_ETA = this.modelMaster.ETA.replace(/-/g,"");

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
          if(item.PRICE_TYPE_CODE == "05"){
            item.UNIT_PRICE_05 = item.UNIT_PRICE;
          }else{
            item.UNIT_PRICE_05 = 0;
          }

          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.calculateAmt(insertRow);
          this.dsGrdFinishGood.unshift(insertRow);
        });
      }
    },
    callBackFreeItem(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = "";
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO+""+((this.dsGrdFinishGood.length+1)+"").padStart(2, '0');
          insertRow.SEQ = (this.dsGrdFinishGood.length+1);
          insertRow.TLG_KL_RF_DESIGN_MAP_PK = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ERP_ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = "";
          insertRow.ST_UOM = item.UOM;
          insertRow.ST_ORD_QTY = 0;
          insertRow.REF_UNIT_PRICE = "";
          insertRow.ORD_UOM = item.UOM;
          insertRow.ORD_MIN_QTY = 1;
          insertRow.ORD_QTY = 0;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.LOT_UNIT = "";
          insertRow.LOT_QTY = "";
          insertRow.LOT_UOM = "";
          insertRow.ITEM_AMT = 0;
          insertRow.DC_RATE_1 = 0;
          insertRow.DC_AMT_1 = 0;
          insertRow.DC_RATE_2 = 0;
          insertRow.DC_AMT_2 = 0;
          insertRow.DC_RATE_3 = 0;
          insertRow.DC_AMT_3 = 0;
          insertRow.DC_RATE_4 = 0;
          insertRow.DC_AMT_4 = 0;
          insertRow.DC_AMT_TT = 0;
          insertRow.DC_AMT = 0;
          insertRow.VAT_AMT = 0;
          insertRow.TOTAL_AMT = 0;
          insertRow.SALE_UNIT_PRICE = item.SALE_PRICE;
          insertRow.SALE_AMT = 0;
          insertRow.ITEM_ETD = this.modelMaster.ETD.replace(/-/g,"");
          insertRow.ITEM_ETA = this.modelMaster.ETA.replace(/-/g,"");

          insertRow.DESCRIPTION = "";
          insertRow.ITEM_TYPE = "";
          insertRow.REF01_UOM = item.REF_UOM;
          insertRow.REF01_RATE = 0;
          insertRow.REF01_UNIT_PRICE = item.SALE_PRICE;
          insertRow.REF01_QTY = 0;

          insertRow.REF02_UOM = item.REF_UOM_2;
          insertRow.REF02_RATE = 0;
          insertRow.REF02_UNIT_PRICE = item.SALE_PRICE;
          insertRow.REF02_QTY = 0;

          insertRow.REF03_UOM = 0;
          insertRow.REF03_RATE = 0;
          insertRow.REF03_UNIT_PRICE = item.SALE_PRICE;
          insertRow.REF03_QTY = 0;

          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.calculateAmt(insertRow);
          this.dsGrdFinishGood.unshift(insertRow);
        });
      }
    },
    callBackFreeItemService(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = "";
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO+""+((this.dsGrdService.length+1)+"").padStart(2, '0');
          insertRow.SEQ_NUM = (this.dsGrdService.length+1);
          insertRow.REF_NO = "";
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = "";
          insertRow.ORD_QTY = 0;
          insertRow.ORD_UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.ITEM_AMOUNT = 0;

          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.dsGrdService.unshift(insertRow);
        });
      }
    },
    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'DELI_TO':
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'BILL_TO':
          this.$refs.billtoDialog.dialogIsShow = true;
          break;
        case 'DELI_METHOD':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGCM0250";
          break;
        case 'DELI_TERM':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGCM0260";
          break;
        case 'EX_NATION':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGCM0210";
          break;
        case 'DEST_NATION':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGCM0220";
          break;
        case 'EX_PORT':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "IEBS0020";
          break;
        case 'DEST_PORT':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "IEBS0021";
          break;
        case 'ORD_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGSA1020";
          break;
        case 'PRICE_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGCM0130";
          break;
        case 'PAY_METHOD':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGCM0110";
          break;
        case 'PAY_TERM':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGCM0120";
          break;
        case 'PRIORITY':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGSA1040";
          break;
        case 'PROD_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGSA1030";
          break;
        case 'STOCK_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGSA1050";
          break;
        case 'SOITEMPRICE_CUST':
          this.$refs.SOItemPrice_CustDialog.dialogIsShow = true;
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_2010020('select');
          break;
        case 'btnAddNewMaster':
          this.resetInputData();
        break;
        case 'btnSaveMaster':
          if(this.onSaveValidate()){
            if(this.modelMaster.PK == ""){
              this.modelMaster.ACTION = "INSERT";
              this.modelMaster._rowstatus = "INSERT";
						}else{
              this.modelMaster.ACTION = "UPDATE";
              this.modelMaster._rowstatus = "UPDATE";
            }
            this.DSO_210020_1('update');
          }
          break;
        case 'btnDelMaster':
          this.$refs.refDeleteMasterConfirm.dialogIsShow = true;
          
          break;
        case 'btnFreeItem':
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case 'btnSaveFinishGood':
          if(this.onSaveValidate()){
            if(this.modelMaster.PK != ""){
              this.DSO_GRD_2010020_2();
            }else{
              this.DSO_210020_1('update');
              //this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_SAVE_MASTER_FIRST");
            }
          }
          break;
        case 'btnSubmit':
          this.submitType = "SUBMIT";
          this.$refs.refSubmitConfirm.showConfirm(this.$t("do_you_want_submit"));
         // this.$refs.refSubmitConfirm.dialogIsShow = true;          
          break;
        case "btnCancel":
          this.submitType = "CANCEL";
          this.$refs.refSubmitConfirm.showConfirm(this.$t("do_you_want_cancel"),"warning");
          break;  

        case 'btnDelFinishGood':
          this.$refs.refDeleteConfirm.dialogIsShow = true;
          
          break;
        case 'btnSOItemPrice':
          this.$refs.refSOItemPriceDialog.dialogIsShow = true;
          this.$refs.refSOItemPriceDialog.dsGrdSOItemPriceSearch = [];
          this.$refs.refSOItemPriceDialog.dsGrdSOItemPriceSelected = [];
          this.$refs.refSOItemPriceDialog.modelSOPrice.CUST_NM = this.modelMaster.BILL_TO_NAME;
          this.$refs.refSOItemPriceDialog.modelSOPrice.CUST_PK = this.modelMaster.BILL_TO_PK;
                    
          break;
        case 'btnSaveService':
          if(this.onSaveValidate()){
            if(this.modelMaster.PK != ""){
              this.DSO_GRD_2010020_4();
            }else{
              this.DSO_210020_1('update');
              //this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_SAVE_MASTER_FIRST");
            }
          }
        break;
        case 'btnDelService':
          this.$refs.refDelServiceConfirm.dialogIsShow = true;
          break;
        case 'btnAddService':
          this.$refs.refFreeItemServiceDialog.dialogIsShow = true;
          this.$refs.refFreeItemServiceDialog.dataGrid1 = [];
          this.$refs.refFreeItemServiceDialog.dataGrid2 = [];
          break;
        case 'btnPrint':
          this.onReport();
          break;
      }
    },
    onSaveValidate(){
      if(this.modelMaster.DELI_TO_PK == ""){
        this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_INPUT_DELI_TO");
        return false;
      }else if(this.modelMaster.BILL_TO_PK == ""){
        this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_INPUT_BILL_TO_FIRST");
        return false;
      }else if(this.modelMaster.FACTORY == ""){
        this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_SELECT_FACTORY_FIRST");
        return false;
      }

      for(var i = 0; i <this.dsGrdFinishGood.length; i++){
        if(!this._hasValue(this.dsGrdFinishGood[i].ST_ORD_QTY) && !this._hasValue(this.dsGrdFinishGood[i].ORD_QTY)){
          this.$refs.alertDialog.showAlert("error", "Error", this.$t("msg_pls_input_quantity_for_row")+" "+this.dsGrdFinishGood[i].SEQ);
          return false;
        }

        if(this.dsGrdFinishGood[i].ORD_MIN_QTY > 1 && this.dsGrdFinishGood[i].ORD_MIN_QTY > his.dsGrdFinishGood[i].ORD_QTY){
          this.$refs.alertDialog.showAlert("error", "Error", this.$t("msg_pls_check_ord_qty_is_smaller_min_qty_for_row")+" "+this.dsGrdFinishGood[i].SEQ);
          return false;
        }
      }
      return true;
    },
    onCellClickGrdFinishGood(e){
      this.$refs.refGrdFinishGood.instance.focus(e.cellElement);
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInserted(e) {
      this.dsGrdFinishGood.unshift(e.data);
      this.dsGrdFinishGood.pop();
    },

    checkUpdated(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }
        this.txtQty = this.dsGrdFinishGood.length>0 ? this.dsGrdFinishGood.map(item => item.ORD_QTY).reduce((prev, next) => prev + next) : 0;
        this.calculateAmt(e.data);
      }
    },
    initNewRowService(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInsertedService(e) {
      this.dsGrdService.unshift(e.data);
      this.dsGrdService.pop();
    },

    checkUpdatedService(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }
      }
    },
    calculateAmt(item){
      var ord_qty = Number(item.ORD_QTY);
      var u_price = Number(item.UNIT_PRICE);

      var item_amt = ord_qty*u_price;
      var discount_rate = this._hasValue(this.modelMaster.DISCOUNT_RATE) ? Number(this.modelMaster.DISCOUNT_RATE)/100 : 0;
      var dc_amt = item_amt * discount_rate;
      var vat_rate = this._hasValue(this.modelMaster.TAX_RATE) ? Number(this.modelMaster.TAX_RATE)/100 : 0;
      
      var dc_rate_1 = Number(item.DC_RATE_1)/100;
      var dc_rate_2 = Number(item.DC_RATE_2)/100;
      var dc_rate_3 = Number(item.DC_RATE_3)/100;
      var dc_rate_4 = Number(item.DC_RATE_4)/100;

      var dc_total_amt = 0;
      var dc_Amt_1 = Number((item_amt * dc_rate_1).toFixed(0));
      dc_total_amt += dc_Amt_1;
      var dc_Amt_2 = Number(((item_amt - dc_total_amt)*dc_rate_2).toFixed(0));
      dc_total_amt += dc_Amt_2;
      var dc_Amt_3 = Number(((item_amt - dc_total_amt)*dc_rate_3).toFixed(0));
      dc_total_amt += dc_Amt_3;
      var dc_Amt_4 = Number(((item_amt - dc_total_amt)*dc_rate_4).toFixed(0));
      dc_total_amt += dc_Amt_4;

      var vat_amt = (item_amt-dc_amt - dc_total_amt) * vat_rate;

      var total_amt = item_amt + vat_amt - dc_total_amt;

      item.REF_UNIT_PRICE = u_price;
      item.ST_ORD_QTY = ord_qty;
      item.ITEM_AMT = item_amt;
      item.DC_AMT = dc_amt;
      item.VAT_AMT = vat_amt;
      item.DC_AMT_1 = dc_Amt_1;
      item.DC_AMT_2 = dc_Amt_2;
      item.DC_AMT_3 = dc_Amt_3;
      item.DC_AMT_4 = dc_Amt_4;
      item.DC_AMT_TT = dc_total_amt;
      item.TOTAL_AMT = total_amt;
    },
    onCellClickGrdSearch(_event){
      if(_event.data){
        this.modelMaster.PK = _event.data.PK;
        this.dsGrdFinishGood = [];
        this.dsGrdService = [];
        this.DSO_210020_1('select');
        this.DSO_GRD_2010020_2('select');
        this.DSO_GRD_2010020_4('select');
      }
      
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && (e.column.dataField == "ORD_QTY" || e.column.dataField == "UNIT_PRICE" )) {
        let colorEnableEdit = this.modelMaster.STATUS == "APPROVED" ? "" : "#F9FBE7";
        //this.$refs.grdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
    onSubmit(){
      this.LG_PRO_2010020_1('update');
    },
    onDelete(obj){
      switch(obj){
        case 'MASTER':
          if(this.modelMaster.PK != ""){
            this.modelMaster.ACTION = "DELETE";
            this.modelMaster._rowstatus = "DELETE";
            this.DSO_210020_1('update');
          }
          break;
        case 'DETAIL':
          var arrRowSelected =  this.$refs.refGrdFinishGood.instance.getSelectedRowsData();
          var isUpdate = false;
          for(var i = 0; i < arrRowSelected.length; i++){
            if(this._hasValue(arrRowSelected[i].PK)){
              var arrIdx = this.dsGrdFinishGood.findIndex(e => e.PK == arrRowSelected[i].PK);
              this.dsGrdFinishGood[arrIdx]._rowstatus = 'DELETE';
              isUpdate = true;
            }else{
              var arrIdx = this.dsGrdFinishGood.findIndex(e => e.RowID == arrRowSelected[i].RowID);
              this.dsGrdFinishGood.splice(arrIdx,1);
            }
          }
            
          if(isUpdate){
            this.DSO_GRD_2010020_2();
          }
          break;
        case 'DETAIL_SERVICE':
          var arrRowSelected =  this.$refs.refGrdService.instance.getSelectedRowsData();
          var isUpdate = false;
          for(var i = 0; i < arrRowSelected.length; i++){
            if(this._hasValue(arrRowSelected[i].PK)){
              var arrIdx = this.dsGrdService.findIndex(e => e.PK == arrRowSelected[i].PK);
              this.dsGrdService[arrIdx]._rowstatus = 'DELETE';
              isUpdate = true;
            }else{
              var arrIdx = this.dsGrdService.findIndex(e => e.RowID == arrRowSelected[i].RowID);
              this.dsGrdService.splice(arrIdx,1);
            }
          }
            
          if(isUpdate){
            this.DSO_GRD_2010020_4();
          }
          break;
      }
    },
    async onReport(){
      try {
        this.processingDialog = true;
        var res = await this.$axios.$get("/report/rpt2010020/"+this.modelSearch.REPORT, {
            responseType: "blob",
            params: {
              para: [{MASTER_PK: this.modelMaster.PK}]
            }
          });

        if (res) {
          this.processingDialog = false;
          this.showNotification(
            "success",
            this.$t("export_report_successful"),
            "",
            4000
          );
          let blob = new Blob([res], {
            type:
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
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
    callBackLogisticCode(obj){

    },
    async DSO_210020_1(action= 'update'){
      const dso = {
        type: "control",
        selpro: "LG_SEL_2010020_1",
        updpro: "LG_UPD_2010020_1",
        para: [this.modelMaster.PK],
        elname: ["_rowstatus", "PK", "ORDER_DT", "TLG_IT_STITEM_PK",  "BILL_TO_PK", "DELI_TO_PK", "DELI_METHOD", "DELI_TERM", "DELI_LOC_PK", "EX_NATION", "DEST_NATION", "PO_NO", 
                  "EX_PORT", "DEST_PORT", "PO_DATE", "ORDER_TYPE", "PRICE_TYPE", "PAY_FORM", "PAY_TERM", "EMP_PK", "ORD_AMT", "TAX_AMT", "TOTAL_AMT", "TAX_RATE", "CCY_UNIT", 
                  "EXCHANGE_RATE", "SALE_REP", "BUY_REP", "ORD_PRIORITY","SALE_TYPE","STOCK_TYPE","DESCRIPTION","ATT01", "ATT02","CONTRACT_NO","CONTRACT_DATE","ATT05",
                  "ATT06","ATT07","ATT08","ATT09","ATT10", "ATT11","ATT12","ETD","ETA", "DISCOUNT_AMOUNT","DISCOUNT_RATE","PRODUCTION_MARKS","MARKING_MARKS", "FINISHING_MARKS",
                  "PACKING_MARKS","SHIPPING_MARKS","TLG_PR_FACTORY_PK", "DELI_ADDR","VEHICLE_CODE","DC_TYPE_10","RATE_1_10","RATE_2_10","RATE_3_10", "RATE_4_10",
                  "DC_AMT_1_10","DC_AMT_2_10","DC_AMT_3_10","DC_AMT_4_10","DC_AMT_TT_10","DC_TYPE_20","RATE_1_20","RATE_2_20","RATE_3_20","RATE_4_20", "DC_AMT_1_20",
                  "DC_AMT_2_20","DC_AMT_3_20","DC_AMT_4_20","DC_AMT_TT_20","DC_TYPE_30","RATE_1_30","RATE_2_30","RATE_3_30","RATE_4_30","DC_AMT_1_30","DC_AMT_2_30",
                  "DC_AMT_3_30", "DC_AMT_4_30","DC_AMT_TT_30","DC_AMT_TT_SUM"],
        data: this.modelMaster
      };
      const row = await this._dsoCall(dso, action, false);
      
      if (row) {
        if(this.modelMaster._rowstatus == "DELETE"){
          this.resetInputData();
        }else{
          this.modelMaster = { ...row };
          if(action == 'update'){
            for(var i = 0; i < this.dsGrdFinishGood.length; i++){
              this.dsGrdFinishGood[i].TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
            }

            for(var i = 0; i < this.dsGrdService.length; i++){
              this.dsGrdService[i].TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
            }

            this.DSO_GRD_2010020_2();
            this.DSO_GRD_2010020_4();
          }
        }

        this.isEnabled = (this.modelMaster.STATUS == "APPROVED" ? false : true);
      }
    },
    /*NOTE: */
		async DSO_GRD_2010020(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010020',
        para: [this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.SLIP_NO, this.modelSearch.SEARCH_NO, this.modelSearch.STATUS, 
              this.user.THR_ABEMP_PK, this.modelSearch.USER_YN ? "Y" : "N", this.modelSearch.FACTORY]
      }
      this.dsGrdSearch = await this._dsoCall(dso, action, false);
    },
    /*NOTE: */
		async DSO_GRD_2010020_3() {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_2010020_3',
        para: [this.modelMaster.BILL_TO_PK],
        data: this.modelMaster
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.modelMaster.DC_TYPE_10 = row.DC_TYPE_10 ;
        this.modelMaster.RATE_1_10 = row.DC_RATE_1_10;
        this.modelMaster.RATE_2_10 = row.DC_RATE_2_10 ;
        this.modelMaster.RATE_3_10 = row.DC_RATE_3_10 ;
        this.modelMaster.RATE_4_10 = row.DC_RATE_4_10 ;
        this.modelMaster.DC_TYPE_20 = row.DC_TYPE_20 ;
        this.modelMaster.RATE_1_20 = row.DC_RATE_1_20 ;
        this.modelMaster.RATE_2_20 = row.DC_RATE_2_20 ;
        this.modelMaster.RATE_3_20 = row.DC_RATE_3_20 ;
        this.modelMaster.RATE_4_20 = row.DC_RATE_4_20 ;
        this.modelMaster.DC_TYPE_30 = row.DC_TYPE_30 ;
        this.modelMaster.RATE_1_30 = row.DC_RATE_1_30 ;
        this.modelMaster.RATE_2_30 = row.DC_RATE_2_30 ;
        this.modelMaster.RATE_3_30 = row.DC_RATE_3_30 ;
        this.modelMaster.RATE_4_30 = row.DC_RATE_4_30 ;
      }
    },
    /*NOTE: */
		async DSO_GRD_2010020_5(action='select') {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_2010020_5',
        para: [this.modelMaster.DELI_TO_PK],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row.length > 0) {
        if(!this._hasValue(this.modelMaster.PK)){
          this.modelMaster.BILL_TO_PK = row.BILL_TO_PK ;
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
          this.modelMaster.DELI_ADDR = row.DELI_ADDR;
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
      }
    },

    /*NOTE: */
		async DSO_GRD_2010020_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010020_2',
        updpro: 'LG_UPD_2010020_2',
        para: [this.modelMaster.PK],
        elname: [ '_rowstatus',
                  'PK',
                  'TLG_CO_SALEORDER_M_PK',
                  'SO_ITEM_NO',
                  'SEQ',
                  'TLG_KL_RF_DESIGN_MAP_PK',
                  'TLG_IT_ITEM_PK',
                  'ITEM_CODE',
                  'ERP_ITEM_CODE',
                  'ITEM_NAME',
                  'CUST_ITEM_NM',
                  'ST_UOM',
                  'ST_ORD_QTY',
                  'REF_UNIT_PRICE',
                  'ORD_UOM',
                  'ORD_UNIT',
                  'ORD_MIN_QTY',
                  'ORD_QTY',
                  'UNIT_PRICE',
                  'LOT_UNIT',
                  'LOT_QTY',
                  'LOT_UOM',
                  'ITEM_AMT',
                  'DC_RATE_1',
                  'DC_AMT_1',
                  'DC_RATE_2',
                  'DC_AMT_2',
                  'DC_RATE_3',
                  'DC_AMT_3',
                  'DC_RATE_4',
                  'DC_AMT_4',
                  'DC_AMT_TT',
                  'DC_AMT',
                  'VAT_AMT',
                  'TOTAL_AMT',
                  'SALE_UNIT_PRICE',
                  'SALE_AMT',
                  'ITEM_ETD',
                  'ITEM_ETA',
                  'DESCRIPTION',
                  'ITEM_TYPE',
                  'REF01_UOM',
                  'REF01_RATE',
                  'REF01_UNIT_PRICE',
                  'REF01_QTY',
                  'REF02_UOM',
                  'REF02_RATE',
                  'REF02_UNIT_PRICE',
                  'REF02_QTY',
                  'REF03_UOM',
                  'REF03_RATE',
                  'REF03_UNIT_PRICE',
                  'REF03_QTY',
                  'PRICE_TYPE',
                  'UNIT_PRICE_05'],
        data: this.dsGrdFinishGood
      }
      const result = await this._dsoCall(dso, action, false);
      if(result){
        this.dsGrdFinishGood = result;
        this.txtQty = this.dsGrdFinishGood.length>0 ? this.dsGrdFinishGood.map(item => item.ORD_QTY).reduce((prev, next) => prev + next) : 0;

        if(action == 'update'){
          this.DSO_210020_1('select');
        }
      }
    },
    /*NOTE: */
		async DSO_GRD_2010020_4(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010020_4',
        updpro: 'LG_UPD_2010020_4',
        para: [this.modelMaster.PK],
        elname: [ '_rowstatus', 'PK', 'TLG_CO_SALEORDER_M_PK', 'TLG_IT_ITEM_PK', 'SO_ITEM_NO', 'SEQ_NUM', 'REF_NO', 'ITEM_CODE', 'ITEM_NAME', 
                  'CUST_ITEM_NM', 'ORD_QTY', 'ORD_UOM', 'UNIT_PRICE', 'ITEM_AMOUNT'],
        data: this.dsGrdService
      }
      const result = await this._dsoCall(dso, action, false);
      if(result){
        this.dsGrdService = result;
      }
    },
    
    async LG_PRO_2010020_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_2010020_1',
        para: [this.modelMaster.PK, this.submitType],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.DSO_210020_1('select');
      }
    },
    /*NOTE: */
		async LG_LST_2010020(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_2010020',
        para: _param
			}
			switch(_param[0]){
        case "FACTORY":
          const lstFactoryTemp = await this._dsoCall(dso, 'select', false);
          if(lstFactoryTemp){
            this.dataList.lstFactory = [...lstFactoryTemp];
            this.dataList.lstFactoryMaster = [...lstFactoryTemp];
            this.dataList.lstFactory.unshift({CODEKEY: "", CODEDESC: ""});
            this.modelMaster.TLG_PR_FACTORY_PK = this.dataList.lstFactoryMaster.length>0 ? this.dataList.lstFactoryMaster[0].CODEKEY : "";
          }
        break;
        case 'REPORT':
          // this.dataList.lstReport = await this._dsoCall(dso, 'select', false);
          // this.modelSearch.REPORT = this.dataList.lstReport.length>0 ? this.dataList.lstReport[0].CODEKEY : "";
          break;
      }
    },
  }
}
</script>
