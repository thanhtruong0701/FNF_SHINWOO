<template>
    <v-container fluid class="px-0 pt-0">
      <v-card class="backgr">
        <v-row no-gutters>
            <v-col cols="12" lg="3" class="px-1 py-1 pl-2">
                <HROrg :lstData="lstOrg" v-model="selectedOrg"></HROrg>
            </v-col>
            
            <v-col cols="12" lg="3" class='px-1 py-1'>
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation"> </BaseSelect>
            </v-col>

            <v-col cols="12" lg="3" class='px-1 py-1'>
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus"> </BaseSelect>
            </v-col>
            
            <v-col cols="12" lg="3" class="px-1 py-1 pr-4">
                <v-row no-gutters>
                <v-spacer></v-spacer>
                <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch"/> 
                </v-row>
            </v-col>
        </v-row>
        <v-row no-gutters >
          <v-col cols="12" lg="3" class='px-1 py-1 pl-2'>
              <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="typeList" v-model="selectedType"> </BaseSelect>
          </v-col>
          <v-col cols="12" lg="3" v-show="isShow">
            <v-row no-gutters>
                <v-col cols="12" lg="6" class='px-1 py-1'>
                    <BaseDatePicker v-model="selectedFromMonth" month default outlined :label="$t('month_from')"  :clearable="false"></BaseDatePicker>
                </v-col>
                <v-col cols="12" lg="6" class='px-1 py-1'>
                    <BaseDatePicker v-model="selectedToMonth" month default outlined :label="$t('month_to')"  :clearable="false" ></BaseDatePicker>
                </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" v-show="!isShow">
            <v-row no-gutters >
              <v-col cols="12" lg="6" class='px-1 py-1'>
                  <BaseDatePicker default year v-model="selectedFromYear" outlined  :label="$t('year_from')" :clearable="false"></BaseDatePicker>
              </v-col>
              <v-col cols="12" lg="6" class='px-1 py-1'>
                  <BaseDatePicker default year v-model="selectedToYear" outlined  :label="$t('year_to')" :clearable="false"></BaseDatePicker>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class='px-1 py-1'>
            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="typeSum" v-model="selectedSum"></BaseSelect>
          </v-col>
        </v-row>
        <!-- chart -->
        <v-row no-gutters class="grow" v-show="false">
          <v-col cols="12" lg="9" class="pl-4">
            <v-row no-gutters>
              <v-col cols="12" lg="4" class="pt-2 headcountAbspl-2 pr-2">
                <v-card class="borr">
                  <v-row no-gutters align="center" justify="center">
                    <span class="total1">{{this.$t("headcount")}}</span>      
                  </v-row>
                  <v-row no-gutters align="center" justify="center">
                    <span class="colortotal1">{{headcount}}</span>
                  </v-row>
                </v-card>
              </v-col>
              <v-col cols="12" lg="4" class="pt-2 pl-2 pr-2">
                <v-card class="borr">
                  
                  <v-row no-gutters align="center" justify="center">
                    <span class="total1">{{this.$t("absebteeism_rate")}}</span>      
                  </v-row>
                  <v-row no-gutters align="center" justify="center">
                    <span class="colortotal1">{{headcountAbsTotal}}</span>
                  </v-row>

                </v-card>
              </v-col>
              <v-col cols="12" lg="4" class="pt-2 pl-2 pr-2">
                <v-card class="borr">
                  
                  <v-row no-gutters align="center" justify="center">
                    <span class="total1">{{this.$t("position_rate")}}</span>      
                  </v-row>
                  <v-row no-gutters align="center" justify="center">
                    <span class="colortotal1">{{totalPos}}</span>
                  </v-row>

                </v-card>
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col cols="12" lg="6" class="pt-4 pr-4">
                <v-card class="borr widthC " >
                  <v-row no-gutters align="center" justify="center" class="pt-4">
                    <apexchart height="350" type="donut" :options="optionsContractType" :series="dataContractType"></apexchart>    
                  </v-row>
                </v-card>
              </v-col>
              <v-col cols="12" lg="6"  class="pt-4 pr-2 ">
                <v-card class="borr">
                  <v-row no-gutters>
                    <v-col cols="12" class="pt-4 pr-4">
                      <apexchart height="342" type="bar" :options="optionsSeniority" :series="dataSeniority"></apexchart>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="pt-2 pl-2 pr-4">
            <v-card class="borr" height="100%">
                <v-row no-gutters class="pt-4">
                  <v-col cols="12" lg="4" class="" align-self="center">
                    <v-img  height="100" width="100" :src="image_male"></v-img>             
                  </v-col>
                  <v-col cols="12" lg="8" class="colorR" align-self="center">
                    <v-row no-gutters align="center" justify="center">
                      <span class="sizeGender">Males</span>
                    </v-row>
                    <v-row no-gutters align="center" justify="center">
                      <span class="colortotal1">{{headcountMales}}</span>
                    </v-row>
                  </v-col>
                </v-row>
                <v-row no-gutters class="pt-4 pb-4">
                  <v-col cols="12" lg="4" class="" align-self="center">
                    <v-img height="100" width="100" :src="image_female"></v-img>             
                  </v-col>
                  <v-col cols="12" lg="8" class="colorR" align-self="center">
                    <v-row no-gutters align="center" justify="center">
                      <span class="sizeGender">Females</span>
                    </v-row>
                    <v-row no-gutters align="center" justify="center">
                      <span class="colortotal">{{headcountFemales}}</span>
                    </v-row>
                  </v-col>
                </v-row>
                <v-divider ></v-divider>
                <v-row no-gutters class="pt-2 pb-2">
                  <v-col cols="12" align-self="center">
                    <v-row no-gutters align="center" justify="center">
                     <span class="total1">Other</span> 
                    </v-row>
                    <v-row no-gutters align="center" justify="center">
                      <span class="colortotal1">{{headcountOther}}</span>
                    </v-row>
                  </v-col>
                </v-row>
                <v-divider ></v-divider>
                <v-row no-gutters class="pt-2 pb-2">
                  <v-col cols="12" align-self="center">
                    <v-row no-gutters align="center" justify="center">
                     <span class="total1">JobType Rate</span> 
                    </v-row>
                    <v-row no-gutters align="center" justify="center">
                      <span class="colortotal1">{{totalJobType}}</span>
                    </v-row>
                  </v-col>
                </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row no-gutters class="">
          <v-col cols="6" class="pt-2">
            <v-row no-gutters v-show="false">
                <v-col cols="12" lg="4" class="pt-2 pl-2 pr-2">
                  <v-card class="borr">
                    <v-col cols="12" class="pt-4 pl-4 pr-4 pb-4">
                      <v-row no-gutters align="center" justify="center">
                        <span class="total4">{{$t("headcount_division")}}</span>      
                      </v-row>
                      <v-row no-gutters align="center" justify="center">
                        <span class="colortotal1">{{headcountDivsionAvg}}%</span>
                      </v-row>
                      <v-divider ></v-divider>
                      <v-row no-gutters align="center" justify="center">
                        <span class="total1">{{$t("avg._division")}}</span>      
                      </v-row>
                      <v-row no-gutters align="center" justify="center">
                        <span class="colortotal1">{{headcountDivsion}}</span>
                      </v-row>
                    </v-col>
                  </v-card>
                </v-col>
                <v-col cols="12" lg="4" class="pt-2 pl-2 pr-2">
                  <v-card class="borr">
                    <v-col cols="12" class="pt-4 pl-4 pr-4 pb-4">
                      <v-row no-gutters align="center" justify="center">
                        <span class="total4">{{$t("headcount_position")}}</span>      
                      </v-row>
                      <v-row no-gutters align="center" justify="center">
                        <span class="colortotal2">{{100}}%</span>
                      </v-row>
                      <v-divider ></v-divider>
                      <v-row no-gutters align="center" justify="center">
                        <span class="total1">{{$t("avg._position")}}</span>      
                      </v-row>
                      <v-row no-gutters align="center" justify="center">
                        <span class="colortotal2">{{headcountPosition}}</span>
                      </v-row>
                    </v-col>
                  </v-card>
                </v-col>
                <v-col cols="12" lg="4" class="pt-2 pl-2 pr-2">
                  <v-card class="borr">
                    <v-col cols="12" class="pt-4 pl-4 pr-4 pb-4">
                      <v-row no-gutters align="center" justify="center">
                        <span class="total4">{{$t("headcount_jobtype")}}</span>      
                      </v-row>
                      <v-row no-gutters align="center" justify="center">
                        <span class="colortotal3">50%</span>
                      </v-row>
                      <v-divider ></v-divider>
                      <v-row no-gutters align="center" justify="center">
                        <span class="total1">{{$t("avg._jobtype")}}</span>      
                      </v-row>
                      <v-row no-gutters align="center" justify="center">
                        <span class="colortotal3">{{headcountJobType}}</span>
                      </v-row>
                    </v-col>
                  </v-card>
                </v-col>
            </v-row>

            <v-row no-gutters >
              <v-col cols="12"  class="pt-2 pl-2 pr-2">
                <v-card class="borr" height="100%">
                  <v-row no-gutters>
                    <v-col cols="12" class="pt-4 pr-2">
                      <apexchart type="bar" :options="optionsGender" :series="dataGender"></apexchart>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>     
            </v-row>
            <v-row no-gutters>
              <v-col cols="12" class="pt-4 pl-2 pr-2">
                  <v-card class="borr">
                    <v-row no-gutters>
                      <v-col cols="12" lg="6">
                        <v-row no-gutters class="pt-4 pb-4">
                          <v-col cols="12" lg="4" class="pl-2" align-self="center">
                            <v-img height="80" width="80" :src="image_newhire"></v-img>             
                          </v-col>
                          <v-col cols="12" lg="8" align-self="center">
                            <v-row no-gutters align="center" justify="center">
                              <span class="total4">{{$t("new_hire")}}</span>
                            </v-row>
                            <v-row no-gutters align="center" justify="center">
                              <span class="colortotal4">{{totalJoin}}</span>
                            </v-row>
                          </v-col>
                        </v-row>
                      </v-col>
                      <v-divider vertical></v-divider>
                      <v-col cols="12" lg="6" class="pl-2">
                        <v-row no-gutters class="pt-4 pb-4">
                          <v-col cols="12" lg="4" class="pl-2" align-self="center">
                            <v-img height="80" width="80" :src="image_resign"></v-img>             
                          </v-col>
                          <v-col cols="12" lg="8" align-self="center">
                            <v-row no-gutters align="center" justify="center">
                              <span class="total4">{{$t("resign")}}</span>
                            </v-row>
                            <v-row no-gutters align="center" justify="center">
                              <span class="colortotal5"> {{totalLef}}</span>
                            </v-row>
                          </v-col>
                        </v-row>
                      </v-col>
                    </v-row>
                  </v-card>
                </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col cols="12"  class="pt-4 pl-2 pr-2">
                <v-card class="borr">
                  <v-row no-gutters>
                    <v-col cols="12" lg="6">
                      <v-row no-gutters>
                        <v-col cols="12" lg="4" class="pt-8 pl-4 pr-2 pb-4">
                            <v-img height="70" width="70" :src="image_absence"></v-img>
                        </v-col>
                        <v-col cols="12" lg="8" class="pt-4 pl-2 pr-2 pb-4">
                          <v-row no-gutters align="center" justify="center">
                            <span class="total4">{{$t("headcount_absence")}}</span>      
                          </v-row>
                          <v-row no-gutters align="center" justify="center">
                            <span class="colortotal4">{{headcountAbs}}%</span>
                          </v-row>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-divider vertical></v-divider>
                    <v-col cols="12" lg="6" class="pt-4 pl-2 pr-2 pb-4">
                      <v-row no-gutters align="center" justify="center">
                        <span class="total1">{{$t("avg._absence")}}</span>      
                      </v-row>
                      <v-row no-gutters align="center" justify="center">
                        <span class="colortotal4">{{totalAbsence}}</span>
                      </v-row>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>

            </v-row>
          </v-col>
          <v-col cols="6">
            <v-row no-gutters >
              <v-col cols="12" class="pl-2 pt-4 pb-2 pr-4">
                <v-card class="borr" >
                  <v-row no-gutters align="center" justify="center" class="pt-4 pb-4">
                    <apexchart height="360" type="donut" :options="optionsDivsion" :series="dataDivsion"></apexchart>    
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
  
            <v-row no-gutters>
              <v-col cols="12" class="pt-2 pl-2 pr-4">
                <v-card class="borr" height="100%">
                  <v-row no-gutters>
                    <v-col cols="12" class="pt-4 pr-4">
                      <apexchart height="300" type="bar" :options="optionsAge" :series="dataAge"></apexchart>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <v-row no-gutters class="" v-show="false">
          <v-col cols="12" lg="6">
            <v-row no-gutters>
              <v-col cols="12" class="pt-4 pl-2 pr-2">
                  <v-card class="borr">
                    <v-row no-gutters>
                      <v-col cols="12" lg="6">
                        <v-row no-gutters class="pt-4 pb-4">
                          <v-col cols="12" lg="4" class="pl-2" align-self="center">
                            <v-img height="80" width="80" :src="image_newhire"></v-img>             
                          </v-col>
                          <v-col cols="12" lg="8" align-self="center">
                            <v-row no-gutters align="center" justify="center">
                              <span class="total4">{{$t("new_hire")}}</span>
                            </v-row>
                            <v-row no-gutters align="center" justify="center">
                              <span class="colortotal4">{{totalJoin}}</span>
                            </v-row>
                          </v-col>
                        </v-row>
                      </v-col>
                      <v-divider vertical></v-divider>
                      <v-col cols="12" lg="6" class="pl-2">
                        <v-row no-gutters class="pt-4 pb-4">
                          <v-col cols="12" lg="4" class="pl-2" align-self="center">
                            <v-img height="80" width="80" :src="image_resign"></v-img>             
                          </v-col>
                          <v-col cols="12" lg="8" align-self="center">
                            <v-row no-gutters align="center" justify="center">
                              <span class="total4">{{$t("resign")}}</span>
                            </v-row>
                            <v-row no-gutters align="center" justify="center">
                              <span class="colortotal5"> {{totalLef}}</span>
                            </v-row>
                          </v-col>
                        </v-row>
                      </v-col>
                    </v-row>
                  </v-card>
                </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="6">
            <v-row no-gutters>
              <v-col cols="12"  class="pt-4 pl-2 pr-4">
                <v-card class="borr">
                  <v-row no-gutters>
                    <v-col cols="12" lg="6">
                      <v-row no-gutters>
                        <v-col cols="12" lg="4" class="pt-8 pl-4 pr-2 pb-4">
                            <v-img height="70" width="70" :src="image_absence"></v-img>
                        </v-col>
                        <v-col cols="12" lg="8" class="pt-4 pl-2 pr-2 pb-4">
                          <v-row no-gutters align="center" justify="center">
                            <span class="total4">{{$t("headcount_absence")}}</span>      
                          </v-row>
                          <v-row no-gutters align="center" justify="center">
                            <span class="colortotal4">{{headcountAbs}}%</span>
                          </v-row>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-divider vertical></v-divider>
                    <v-col cols="12" lg="6" class="pt-4 pl-2 pr-2 pb-4">
                      <v-row no-gutters align="center" justify="center">
                        <span class="total1">{{$t("avg._absence")}}</span>      
                      </v-row>
                      <v-row no-gutters align="center" justify="center">
                        <span class="colortotal4">{{totalAbsence}}</span>
                      </v-row>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>

            </v-row>
          </v-col>
        </v-row>
        <v-row no-gutters class="fill-heigth">
          <v-col cols="12" lg="12" class="pt-4 pl-2 pr-4">
            <v-card class="borr" height="100%">
              <v-row no-gutters>
                <v-col cols="12" class="pt-4 pr-2">
                  <apexchart heigth="380" type="area" :options="optionNewhireResign" :series="dataNewhireResign"></apexchart>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row no-gutters>
          <v-col cols="12" lg="7" class="pt-4 pl-2 pr-2">
            <v-row no-gutters>
              <v-col cols="12">
                <v-card class="borr">
                  <v-row no-gutters>
                    <v-col cols="12" class="pt-4 pr-2">
                      <apexchart heigth="380" type="bar" :options="optionPosition" :series="dataPosition"></apexchart>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
            
          </v-col>
          
          <v-col cols="12" lg="5">
           
            <v-row no-gutters>
              <v-col cols="12" class="pt-4 pl-2 pr-4">
                <v-card class="borr">
                  <v-col cols="12" class="pt-4 pb-4">
                    <apexchart  heigth="380" type="donut" :options="optionPosGroup" :series="dataPosGroup"></apexchart>
                  </v-col>
                </v-card>
              </v-col>
            </v-row>
           
          </v-col>
          
        </v-row>
        <v-row no-gutters class="fill-heigth" v-show="false">
          <v-col cols="12" lg="7" class="pt-4 pl-2 pr-2">
            <v-card class="borr" height="100%">
              <v-col cols="12" class="pt-4">
                <apexchart heigth="380" type="bar" :options="optionJob" :series="dataJob"></apexchart>
              </v-col>
            </v-card>
           </v-col>
          <v-col cols="12" lg="5" class="pt-4 pl-2 pr-4">
            <v-card class="borr" height="100%">
              <v-col cols="12" class="pt-4">
                  <apexchart type="pie" :options="optionPieAbs2" :series="dataPieAbs2"></apexchart>
              </v-col>
            </v-card>
           </v-col>
           
           
        </v-row>
        <v-row no-gutters class="fill-heigth" >
          <v-col cols="12" lg="5" class="pt-4 pl-2 pr-2">
            <v-card class="borr" height="100%">
              <v-col cols="12" class="pt-4">
                <apexchart  heigth="380" type="pie" :options="optionPieAbs" :series="dataPieAbs"></apexchart>
              </v-col>
            </v-card>
          </v-col>
          <v-col cols="12" lg="7" class="pt-4 pl-2 pr-4">
            <v-card class="borr" height="100%">
              <v-col cols="12" class="pt-4">
                <apexchart heigth="380" type="bar" :options="optionTotalAbs" :series="dataTotalAbs"></apexchart>
              </v-col>
            </v-card>
          </v-col>
        </v-row>
        <v-row no-gutters class="fill-heigth">
          <v-col cols="12"  class="pt-4 pl-2 pr-4">
            <v-card class="borr" height="100%">
              <v-col cols="12" class="pt-4">
                <apexchart heigth="380" type="bar" :options="optionAbsence" :series="dataAbsence"></apexchart>
              </v-col>
            </v-card>
          </v-col>
        </v-row>
        
      </v-card>
    </v-container>
</template>
<script>
    import VueApexCharts from "vue-apexcharts";
    import moment from "moment";
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    export default {
        layout: 'default',
        middleware: 'user',
        
        components: {
          apexchart: VueApexCharts,
          HROrg,
        },

        data: () => ({
          image_male:  require("@/assets/images/btn/male.png" ),
          image_female: require("@/assets/images/btn/female.png"),
          image_absence: require("@/assets/images/btn/absence.png"),
          image_newhire: require("@/assets/images/btn/newhire.png"),
          image_resign: require("@/assets/images/btn/resign.png"),
          dataContractType:[],
          optionsContractType:{},
          lableContractType:{},
          dataSeniority:[],
          optionsSeniority:{},
          dataGender:[],
          optionsGender:{},
          dataAge:[],
          optionsAge:{},
          dataDivsion:[],
          optionsDivsion:{},
          lableDivsion:{},
          optionNewhireResign:{},
          dataNewhireResign:[],
          optionPieAbs: {},
          dataPieAbs:[],
          optionTotalAbs:{},
          dataTotalAbs:[],
          optionMonthAbs:{},
          dataMonthAbs:[],
          optionPieAbs2:{},
          dataPieAbs2:[],
          optionAbsence:{},
          dataAbsence:[],
          optionPosition: {},
          dataPosition:[],
          optionPosGroup:{},
          dataPosGroup:[],
          optionJob:{},
          dataJob:[],
          lstOrg:[], 
          selectedOrg: null,
          selectedOrg2: null,
          selectedType: null,
          selectedToYear: null,
          nationList:[],
          statusList:[],
          selectedNation:'',
          selectedStatus:'',
          selectedFromMonth: '',
          selectedToMonth: '',
          selectedSum: null,
          selectedFromYear: null,
          dataTenureRang: [],
          headcount: 0,
          headcountMales:0,
          headcountFemales:0,
          headcountOther: 0,
          headcountDivsion:0,
          headcountDivsionAvg:0,
          headcountAbsTotal: 0,
          headcountPosition: 0,
          totalPos:0,
          totalAbsence: 0,
          headcountAbs: 0,
          headcountJobType: 0,
          totalJobType: 0,
          maleOrg:[],
          femaleOrg:[],
          otherOrg:[],
          labelOrg:[],
          labelsAge:[],
          dataJoin:[],
          dataLeft:[],
          dataEmpMonth:[],
          lablesJoLe:[],
          totalJoin:0,
          totalLef:0,
          percentJoin: 0,
          percentLeft: 0,
          checkOrgPk: 0,
          dataPK:[],
          arr:[],
          nameAbs:[],
          totalMonth:[],
          labelsAbs:[],
          dataAbs:[],
          dataPieAbs:[],
          dataTotalAbs:[],
          isShow: true,
          dso: {
            type: 'grid',
            selpro: 'HR_SEL_1010240_EMP_ORG_CHART',
          }
        }),
        watch: {
          selectedType(val){
              if (val == 1) {
                this.isShow = true;
              }else{
                this.isShow = false;
              }
          }

        },

        created() {
          this.prepareCommonData();
          
        },
        mounted() {
        
         
        },
        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 300 },
            typeSum(){
              return[
                  { CODE: 'ALL', NAME: this.$t("detail") },
                  { CODE: 'SUMMARY', NAME: this.$t("sumary") },
              ]
            },
            typeList () {
              return[
                  { CODE: 1, NAME: this.$t("month") },
                  { CODE: 2, NAME: this.$t("year") },
              ]
            },
        },

        methods: {
          async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK); 
            let parentCodes = [
                "HR0009", "HR0022"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK );
            this.nationList = listCommonCode[0];
            this.statusList = listCommonCode[1];
            this.nationList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.statusList.push({ CODE: "ALL", NAME: this.$t("select_all") });
            this.selectedNation = 'ALL';
            this.selectedStatus = 'ALL';
            this.selectedFromMonth = moment(this.selectedFromMonth, 'YYYYMM').format('YYYY') +'01';
            this.selectedSum  = 'ALL';     
            this.selectedOrg2 = this.selectedOrg;
            this.getDataHeadcount();
            this.getDataContractType();
            this.getDataSeniority();
            this.getDataDivision();
            this.getDataAge();
            this.getDataNewhireResign();
            this.getDataPosition();
            this.getDataJobType();
            this.getDataAbsence();
            // this.createdTotalAbs();
            // this.createdMonthAbs();
                
          },
          async getDataHeadcount(){
            let dso = {
              type: "grid",
              selpro: 'HR_SEL_1010250_HEADCOUNT',
              para: [this.selectedNation, this.selectedStatus],
            }
            const _dsoHeadcount = await this._dsoCall(dso,"select", true);
            this.headcount = _dsoHeadcount[0].HEADCOUNT
            
            let dsoAbs = {
              type: "grid",
              selpro: 'HR_SEL_1010250_HEADCOUNTABS',
              para: [this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth],
            }
            const _dsoHeadcountAbs = await this._dsoCall(dsoAbs,"select", true);
           
            this.headcountAbsTotal = _dsoHeadcountAbs[0].HEADCOUNT
            this.headcountAbs = Math.round(this.totalAbsence/this.headcountAbsTotal) *100;
            let so = this.headcountDivsion/this.headcount *100

            this.headcountDivsionAvg = Math.round(so);
          },
          async getDataContractType(){
            this.dso.para = [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth, this.selectedSum];
         
            const _dsoContract = await this._dsoCall(this.dso,"select", true);
            
            let dataContrat = [];
            let lableContrat = [];
            
            let groupODetail = Array.from( new Set(   Array.from( _dsoContract, x => x["CONTRACT_NAME"])));
             for (let i = 0; i < groupODetail.length; i++) {
               if(groupODetail[i] != null){
                 lableContrat.push(groupODetail[i])
                let divDatas = _dsoContract.filter( q => q["CONTRACT_NAME"] == groupODetail[i]);
                
                dataContrat.push(divDatas.length)
               }
                
             }
           
            this.dataContractType = dataContrat;
            this.lableContractType = lableContrat;
            this.createdContractType();
          },
          async getDataSeniority(){
            this.dso.para = [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth, this.selectedSum];
             const _dataOrg = await this._dsoCall(this.dso,"select", true);
             //Tổng nhân viên
             let totalData = []
              for (let j = 0; j < _dataOrg.length; j++) {

                if (_dataOrg[j].FULL_NAME != null) {
                  totalData.push(_dataOrg[j]);
                }
                
              }
              this.headcountDivsion = totalData.length;
             
              //Tổng phần trăm giới tính toàn công ty
              let groupOSex= Array.from( new Set(   Array.from( totalData, x => x["SEX"])));
              let males = 0;
              let females = 0;
              let noGender = 0;
              for (let k = 0; k < groupOSex.length; k++) {
                let divDatas = totalData.filter( q => q["SEX"] == groupOSex[k]);
                if (groupOSex[k] === 'F') {
                    males = divDatas.length

                }else if(groupOSex[k]  === 'M'){
                    females = divDatas.length

                }else{
                    noGender = divDatas.length
                }
              }
              this.headcountMales = Math.round(males/this.headcount * 100) + '%';
              this.headcountFemales = Math.round(females/this.headcount * 100) + '%';
              this.headcountOther = (100 - (Math.round(males/this.headcount * 100) + Math.round(females/this.headcount * 100))) + '%';
            // độ tuổi thâm niên
             let tuoi1 = 0;
             let tuoi2 = 0;
             let tuoi3 = 0;
             let tuoi4 = 0;
             let dataTenure= [];
             let dataAge1 = [];
             let dataAge2 = [];
             let dataAge3 = [];
             let dataAge4 = [];
             for (let i = 0; i < _dataOrg.length; i++) {
              if (_dataOrg[i].SENIORITY >= 0 && _dataOrg[i].SENIORITY <= 2) {
                dataAge1.push(_dataOrg[i]);
                tuoi1 = tuoi1+1;
              }else if(_dataOrg[i].SENIORITY >= 3 && _dataOrg[i].SENIORITY <= 5){
                dataAge2.push(_dataOrg[i]);
                tuoi2 = tuoi2+1
              }else if(_dataOrg[i].SENIORITY >= 6 && _dataOrg[i].SENIORITY <= 10){
                dataAge3.push(_dataOrg[i]);
                tuoi3 = tuoi3+1
              }else{
                dataAge4.push(_dataOrg[i]);
                tuoi4 = tuoi4+1
              }
              
             }
             dataTenure.push(tuoi1)
             dataTenure.push(tuoi2)
             dataTenure.push(tuoi3)
             dataTenure.push(tuoi4)
             this.dataTenureRang = dataTenure
             this.createdSeniority();
          },
          async createdContractType(){
            this.optionsContractType = {
              chart: {
                 width: '100%',
                  type: 'donut',
                  height: 350,
                  events: {
                    dataPointSelection:(event, chartContext, config) => {
                      this.getDataDepartment(config.dataPointIndex)
                    }
                  }, 
              },
              dataLabels: {
                formatter(val, opts) {
                  const name = opts.w.globals.series[opts.seriesIndex]
                  return [val.toFixed(1) + '%',name]
                }
              },
              legend: {
                show: false
              },
              title: {
                  text: this.$t("headcount_by_contract_type") ,
                  align: 'center'
              },
              plotOptions: {
                  customScale: 1,
                  pie: {
                      expandOnClick: true,
                      donut: {
                          labels: {
                              show: true,
                              name: {
                              
                              },
                              value: { 
                              },
                              total: {
                                  show: true,
                                  label: 'Total',
                                  formatter: function (w) {
                                      return w.globals.seriesTotals.reduce((a, b) => {
                                      return a + b
                                      }, 0)
                                  }
                              }
                          }     
                      }
                  },
              },
              // colors: this.colors,
              legend: {
                show:true,
                position: 'bottom',
                  formatter: function(val, opts) {
                      return val ;
                      // + " - " + opts.w.globals.series[opts.seriesIndex]
                  }
              },
              
              labels: this.lableContractType,
            }
          },
          async getDataDivision(){
           
            
            this.dso.para = [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth, this.selectedSum];
            const _dataOrg = await this._dsoCall(this.dso,"select", true);
            let groupODetail = Array.from( new Set(   Array.from( _dataOrg, x => x["DIV_NM"])));
            let groupPK = Array.from( new Set(   Array.from( _dataOrg, x => x["PPK"])));
            let division = [];
            let lableDivsion = [];
            let pk = groupPK;
            for (let i = 0; i < groupODetail.length; i++) {
              let divDatas = _dataOrg.filter( q => q["DIV_NM"] == groupODetail[i]);
             
              lableDivsion.push(groupODetail[i])
              let _data = [];
              for (let j = 0; j < divDatas.length; j++) {
               
                 pk.push(divDatas[0].PK);
                if (divDatas[j].FULL_NAME != null) {
                  _data.push(divDatas[j])
                }
              }
              division.push(_data.length)

             
              
            }
            this.dataPK = pk;
            this.labelOrg = lableDivsion;
             this.dataDivsion = division;
             this.lableDivsion = lableDivsion;
             this.createdDivison();
             this.getDataGender();
          },
          async getDataGender(){
           
            
            this.dso.para = [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth, this.selectedSum];
            const _dataOrg = await this._dsoCall(this.dso,"select", true);
            let groupODetail = Array.from( new Set(   Array.from( _dataOrg, x => x["DIV_NM"])));
            let maleOrg1 = [];
            let femaleOrg1 = [];
            let otherOrg1 = [];


            for (let i = 0; i < groupODetail.length; i++) {
              let divDatas = _dataOrg.filter( q => q["DIV_NM"] == groupODetail[i]);
        
              let _data = [];
              for (let j = 0; j < divDatas.length; j++) {
                if (divDatas[j].FULL_NAME != null) {
                  _data.push(divDatas[j])
                }
              }
           

              let a = 0;
              let b = 0;
              let c = 0;

              let groupSDetail = Array.from( new Set(   Array.from( _data, x => x["SEX"])));
              for (let k = 0; k < groupSDetail.length; k++) {
                
                let sexDatas = _data.filter( q => q["SEX"] == groupSDetail[k]);
                if (groupSDetail[k] === 'F') {
                    b += sexDatas.length
                }else if(groupSDetail[k] === 'M'){
                    a += sexDatas.length

                }else{
                    c += sexDatas.length
                }

              }
              maleOrg1.push(a)
              femaleOrg1.push(-b)
              otherOrg1.push(c)
             
              
            }
            this.maleOrg = maleOrg1;
            this.femaleOrg = femaleOrg1;
            this.otherOrg = otherOrg1;
             this.createdGender();
          },
          async createdDivison(){
            this.optionsDivsion = {
              chart: {
                 width: '100%',
                  type: 'donut',
                  height: 370,
                  events: {
                    dataPointSelection:(event, chartContext, config) => {
                    
                      this.onSearch2(this.dataPK[config.dataPointIndex])
                     
                    }
                  }, 
              },
              dataLabels: {
                formatter(val, opts) {
                  const name = opts.w.globals.series[opts.seriesIndex]
                  return [val.toFixed(1) + '%',name]
                }
              },
              legend: {
                show: false
              },
              title: {
                  text: this.$t("headcount_by_division") ,
                  align: 'center'
              },
              plotOptions: {
                  customScale: 1,
                  pie: {
                      expandOnClick: true,
                      donut: {
                          labels: {
                              show: true,
                              name: {
                              
                              },
                              value: { 
                              },
                              total: {
                                  show: true,
                                  label: 'Total',
                                  formatter: function (w) {
                                      return w.globals.seriesTotals.reduce((a, b) => {
                                      return a + b
                                      }, 0)
                                  }
                              }
                          }     
                      }
                  },
              },
              // colors: this.colors,
              legend: {
                show:true,
                position: 'bottom',
                  formatter: function(val, opts) {
                      return val ;
                      // + " - " + opts.w.globals.series[opts.seriesIndex]
                  }
              },
              
              labels: this.lableDivsion,
            }
          },
          async createdSeniority(){
            this.dataSeniority = [
              {
                name: this.$t("seniority"),
                data: this.dataTenureRang
              }
            ];
            this.optionsSeniority={
              chart: {
             
                height: 342,
                type: 'bar',
                events: {
                  click: function(chart, w, e) {
                  
                  }
                },
                
               },
            // colors: colors,
              plotOptions: {
                bar: {
                  columnWidth: '45%',
                  distributed: true,
                  horizontal: true,
                }
              },
              dataLabels: {
                  enabled: true,
                  style: {
                      fontSize: '12px',
                      colors: ['#fff']
                  },
                  formatter(val) {
                    return val;
                  }
              },
               title: {
                  text: this.$t("headcount_by_tenure_range") ,
                  align: 'center'
              },
              legend: {
                show: false
              },
              xaxis: {
                categories: [
                  ['0-2', this.$t("year")],
                  ['3-5', this.$t("year")],
                  ['6-10', this.$t("year")],
                  this.$t("10 years or more"),
                ],
                labels: {
                  show: true,
                  style: {
                    // colors: colors,
                    fontSize: '12px'
                  },
                  formatter(val) {
                    return val;
                  }
                }
              }
            }
          },
          async getDataAge(){
             this.dso.para = [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth, this.selectedSum];
            const _dataOrg = await this._dsoCall(this.dso,"select", true);
            let arr=[];
            for (let i = 15; i <= 55; i=i+5) {
              let arr2 = {
                from: i, to: i+5
              }
              arr.push(arr2)
            }

            let dataArr = []; 
            let label = [];
            for (let i = 0; i < arr.length; i++) { 
              label.push(arr[i].from +'-' + (arr[i].to-1))
              let data = [];
              for (let j = 0; j < _dataOrg.length; j++) {
                if(_dataOrg[j].AGE >= arr[i].from && _dataOrg[j].AGE < arr[i].to){
                  data.push(_dataOrg[j]);
                } 
              }
              dataArr.push(data.length)
            } 
            let arrData = []
            for (let k = 0; k < _dataOrg.length; k++) {
              if(_dataOrg[k].AGE > 60 ){
                arrData.push(_dataOrg[k])
              } 
            }
            dataArr.push(arrData.length);
            // dataArr.push(dataMore.length)
            label.push('>60')
            this.dataAge = [
              {
                name: this.$t("headcount"),
                data: dataArr
              },
            ];
            this.labelsAge = label;
            this.createdAge();
          },
          async createdAge(){
            
            this.optionsAge={
              chart: {
                type: 'bar',
                height: 350
              },
              plotOptions: {
                bar: {
                  horizontal: false,
                  columnWidth: '55%',
                  endingShape: 'rounded'
                },
              },
              dataLabels: {
                formatter(val) {
                  return val;
                }
              },
              title: {
                text: this.$t("headcount_by_age"),
                align: 'center'
              },
              stroke: {
                show: true,
                width: 2,
                colors: ['transparent']
              },
              xaxis: {
                categories: this.labelsAge,
              },
              yaxis: {
               
              },
              fill: {
                opacity: 1
              },
              tooltip: {
                x: {
                  formatter(val) {
                    return val;
                  }
                },
                y: {
                  formatter(val) {
                    return val;
                  }
                }
              }
            }
          },
          async createdGender(){
            this.dataGender =[
              {
                name: 'Males',
                data: this.maleOrg
              },
              {
                name: 'Females',
                data: this.femaleOrg
              },
              {
                name: 'Other',
                data: this.otherOrg
              }
            ];
            this.optionsGender={
              chart: {
                type: 'bar',
                height: 440,
                stacked: true
              },
              colors: ['#008FFB', '#FF4560', '#fffc00'],
              plotOptions: {
                bar: {
                  horizontal: true,
                  barHeight: '80%',
                },
              },
              dataLabels: {
                enabled: false
              },
              stroke: {
                width: 1,
                colors: ["#fff"]
              },
              
              grid: {
                xaxis: {
                  lines: {
                    show: false
                  }
                }
              },
              yaxis: {
                // min: -5,
                // max: 5,
                title: {
                  // text: 'Age',
                },
              },
              dataLabels: {
                formatter(val) {
                  if(val < 0){
                    return -val;
                  }else{
                    return val;
                  }
                }
              },
              tooltip: {
                shared: false,
                x: {
                  formatter: function (val) {
                    if(val < 0){
                      return -val;
                    }else{
                      return val;
                    }
                    
                  }
                },
                y: {
                  formatter: function (val) {
                    if(val < 0){
                      return -val;
                    }else{
                      return val;
                    }
                  }
                }
              },
              title: {
                text: this.$t("gender_diversitity_bybusiness_unit"),
                align: 'center' 
              },
              xaxis: {
                categories: this.labelOrg ,
                
                labels: {
                  formatter: function (val) {
                    if(val < 0){
                      return -val;
                    }else{
                      return val;
                    }
                  }
                }
              },
            }
          },
          async getDataNewhireResign(){
              
            const dsoJoLe ={
                type: 'grid',
                selpro: 'HR_SEL_1010240_EMP_JOIN_LEFT',
                para: [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedType, this.selectedFromMonth, this.selectedToMonth, this.selectedFromYear, this .selectedToYear]
            }  
            const _dataJoLe = await this._dsoCall(dsoJoLe,"select", true);
            let dataJo = [];
            let dataLe = [];
            let dataEmpMonth = [];
            let labels = [];
            let totalJ = 0;
            let totalL = 0;
            for (let i = 0; i < _dataJoLe.length; i++) {
                dataJo.push(_dataJoLe[i].TOTAL_MJ);
                dataLe.push(_dataJoLe[i].TOTAL_ML);
                dataEmpMonth.push(_dataJoLe[i].TOTAL_EMP_MONTH);
                labels.push(_dataJoLe[i].MONTH);
                totalJ = totalJ + _dataJoLe[i].TOTAL_MJ;
                totalL = totalL + _dataJoLe[i].TOTAL_ML
            }
            this.dataJoin = dataJo;
            this.dataLeft = dataLe;
            this.dataEmpMonth= dataEmpMonth;
            this.lablesJoLe = labels;
            this.totalJoin = totalJ;
            this.totalLef = totalL;
            this.percentJoin = Math.round(totalJ/this.headcount * 100);
            this.percentLeft = Math.round(totalL/this.headcount * 100);
            this.createdNewhireResign();


          },
          async createdNewhireResign(){
            this.dataNewhireResign =[
              {
                  name: this.$t("new_hire"),
                  data: this.dataJoin
              },
              {
                  name: this.$t("resign"),
                  data: this.dataLeft
              },
              {
                  name: this.$t("emloyee_in_month"),
                  data: this.dataEmpMonth
              },
            ];
             this.optionNewhireResign = {
                chart: {
                  height: 350,
                  type: 'area',
                  dropShadow: {
                      enabled: true,
                      color: '#000',
                      top: 18,
                      left: 7,
                      blur: 10,
                      opacity: 0.2
                  },
                  toolbar: {
                      show: true
                  }
                },
                colors: ['#b21f1f', '#00E396', '#CED4DC'],
                enabled: true,
                    dataLabels: {
                        position: 'top',
                        enabled: false
                },
                stroke: {
                    curve: 'smooth'
                },
                title: {
                    text: this.$t("new_hire_&_resign"),
                    align: 'center'
                },
                plotOptions: {
                    bar: {
                        horizontal: false,
                        columnWidth: '50%',
                        // endingShape: 'rounded'
                    },
                },
                  legend: {
                    position: 'top',
                    horizontalAlign: 'left'
                },
                dataLabels: {
                    formatter: function (val, opts) {
                        if (val == 0 ) {
                            return '';
                        }else{
                            return val;
                        }
                    },
                    enabled: true,
                    style: {
                        fontSize: '12px',
                        colors: ['#00FF00', '#FF3300','#CED4DC']
                    }
                },
                stroke: {
                    show: true,
                    width: 1,
                    colors: ['#b21f1f', '#00E396', '#CED4DC'],
                },
                xaxis: {
                    categories: this.lablesJoLe,
                },
                yaxis: {
                },
                fill: {
                    opacity: 1
                },
                tooltip: {
                    y: {
                        formatter: function (val) {
                        return  val + " người"
                        }
                    }
                }
            }
          },
          async getDataPosition(){
            const dso ={
                type: 'grid',
                selpro: 'HR_SEL_1010240_EMP_POS_GROUP',
                para: [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth]
            }  
            
            const _datas = await this._dsoCall(dso,"select", true);
            let heacoundPos = 0;
            for (let i = 0; i < _datas.length; i++) {
              heacoundPos += _datas[i].COUNT_POS
            }
            this.headcountPosition = heacoundPos;
            const dsoTotal ={
                type: 'grid',
                selpro: 'HR_SEL_1010240_TOTAL_POS',
                para: [this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth]
            } 
            let totalPos = 0; 
            const _dataTotal = await this._dsoCall(dsoTotal,"select", true);
            for (let i = 0; i < _dataTotal.length; i++) {
              totalPos += _dataTotal[i].COUNT_POS
            }
            this.totalPos = totalPos;
            let data =[];
            let name = [];
            for (let l = 0; l < _dataTotal.length; l++) {
                data.push(_dataTotal[l].COUNT_POS) 
                name.push(_dataTotal[l].CODE_NM) 
            }
            this.dataPosition=[{
              name: this.$t("position"),
              data: data
            }];
            this.optionPosition = {
              chart: {
                  height: 350,
                  type: 'bar',
                  stacked: true,
                  toolbar: {
                      show: true
                  },
                  events: {
                      click: function(chart, w, e) {
                      
                      }
                  }
              },
              colors: this.colors,
              dataLabels: {
                  enabled: true,
                  dataLabels: {
                      position: 'top',
                      enabled: false
                  },
              },
              
              stroke: {
                  curve: 'smooth'
              },
              title: {
                  text: this.$t("position"),
                  align: 'center'
              },
              plotOptions: {
                  bar: {
                      columnWidth: '60%',
                      distributed: true,
                  }
              },
              dataLabels: {
                  enabled: true,
                  style: {
                      fontSize: '12px',
                      colors: ['#fff']
                  }
              },
              stroke: {
                  show: true,
                  width: 1,
                  colors: ['#fff']
              },
              xaxis: {

                  categories: name,
            
              },
              yaxis: {
              },
              fill: {
                  opacity: 1
              },
              tooltip: {
                  x: {
                      formatter: function (val) {
                      return  val ;
                      }
                  },
                  y: {
                      formatter: function (val) {
                      return  val + " người"
                      }
                  }
              }
                  
            }
            this.getDataPosGroup();
          },
          async getDataPosGroup(){
            const dso ={
                type: 'grid',
                selpro: 'HR_SEL_1010240_EMP_POS_GROUP',
                para: [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth]
            }  
            const _datas = await this._dsoCall(dso,"select", true);
            let arr = [];
            let name = [];
            let groupO= Array.from( new Set(   Array.from( _datas, x => x["CHAR_2"] )   ) );
            for (let i = 0; i < groupO.length; i++) {
                let divDatas = _datas.filter( q => q["CHAR_2"] == groupO[i]);
                let a = 0;
                for (let j = 0; j < divDatas.length; j++) {
                    a+=divDatas[j].COUNT_POS;
                }
                if (groupO[i] == null) {
                    groupO[i] = this.$t("undifined")
                }
                arr.push(a);
                name.push(groupO[i])
            }
            this.dataPosGroup = arr;
            this.optionPosGroup= {
                  chart: {
                    type: 'donut',
                    height: 380,
                    events: {
                        dataPointSelection:(event, chartContext, config) => {
                                this.getDataDepartment(config.dataPointIndex)
                        }
                    }, 
                },
                title: {
                    text: this.$t("position_group")
                },
                plotOptions: {
                    customScale: 1,
                    pie: {
                        expandOnClick: true,
                        donut: {
                            labels: {
                                show: true,
                                name: {
                                
                                },
                                value: { 
                                },
                                total: {
                                    show: true,
                                    label: 'Total',
                                    formatter: function (w) {
                                        return w.globals.seriesTotals.reduce((a, b) => {
                                        return a + b
                                        }, 0)
                                    }
                                }
                            }     
                        }
                    },
                },
                colors: this.colors,
                legend: {
                  show:true,
                  position: 'bottom',
                    formatter: function(val, opts) {
                        return val ;
                        // + " - " + opts.w.globals.series[opts.seriesIndex]
                    }
                },
                labels: name,
            };
          },
          async getDataJobType(){
            const dsoJobType ={
                type: 'grid',
                selpro: 'HR_SEL_1010240_TOTAL_JOB',
                para: [this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth]
            }  
            const _dsoJobType= await this._dsoCall(dsoJobType,"select", true);
            let data =[];
            let name = [];
            let totalJob = 0;
            for (let i = 0; i < _dsoJobType.length; i++) {
              totalJob += _dsoJobType[i].COUNT_JOB
              
            }
            this.totalJobType = totalJob
            const dsoJob ={
                type: 'grid',
                selpro: 'HR_SEL_1010240_EMP_JOB',
                para: [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedFromMonth, this.selectedToMonth]
            }  
            const _dsoJob = await this._dsoCall(dsoJob,"select", true);
            let headcountJob = 0;
            for (let i = 0; i < _dsoJob.length; i++) {
              headcountJob += _dsoJob[i].COUNT_JOB
              
            }
            this.headcountJobType = headcountJob;
              
            for (let l = 0; l < _dsoJob.length; l++) {
                data.push(_dsoJob[l].COUNT_JOB) 
                name.push(_dsoJob[l].CODE_NM) 
            }
            this.dataJob=[{
                    name: "Job",
                    data: data
                    }];
            this.optionJob= {
                chart: {
                    height: 400,
                    type: 'bar',
                    stacked: true,
                    toolbar: {
                        show: true
                    },
                    events: {
                        click: function(chart, w, e) {
                   
                        }
                    }
                },
                colors: this.colors,
                dataLabels: {
                    enabled: true,
                    dataLabels: {
                        position: 'top',
                        enabled: false
                    },
                },
                
                stroke: {
                    curve: 'smooth'
                },
                title: {
                    text: 'Job Type',
                    align: 'center'
                },
                plotOptions: {
                    bar: {
                        columnWidth: '60%',
                        // distributed: true,
                        horizontal: true,
                    }
                },
                dataLabels: {
                    enabled: true,
                    style: {
                        fontSize: '12px',
                        colors: ['#fff']
                    }
                },
                stroke: {
                    show: true,
                    width: 1,
                    colors: ['#fff']
                },
                labels:name,
                // xaxis: {

                //     categories: name,
                //     style: {
                //         colors:this.colors,
                //         fontSize: '12px'
                //     }
                // },
                yaxis: {
                },
                fill: {
                    opacity: 1
                },
                tooltip: {
                    x: {

                    },
                    y: {
                        formatter: function (val) {
                        return  val + " người"
                        }
                    }
                }
                
            }


            this.dataPieAbs2 = data;
            this.optionPieAbs2 ={
              chart: {
                  type: 'pie',
                  height: 380,
                  
              },
              title: {
                  text: ''
              },
              // colors: this.colors,
              plotOptions: {
                  pie: {
                      dataLabels: {
                        offset: -5
                      }
                  }
              },
              theme: {
                  monochrome: {
                      enabled: true
                  }
              },
              legend: {
                  formatter: function(val, opts) {
                      return val + " - " + opts.w.globals.series[opts.seriesIndex]
                  }
              },
                title: {
                  text: 'Percent Employee Absence'
              },
              labels: name,
              xaxis: {
                  style: {
                      colors:this.colors,
                      fontSize: '12px'
                  }
              },
              dataLabels: {
                  formatter(val, opts) {
                      const name = opts.w.globals.labels[opts.seriesIndex]
                      return [name, val.toFixed(1) + '%']
                  }
                  },
                  legend: {
                  show: false
              }
            }
          },
          async getDataAbsence(){
            const dsoAsb ={
                type: 'grid',
                selpro: 'HR_SEL_1010240_ABSENCEN',
                para: [this.user.TCO_COMPANY_PK, this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedType, this.selectedFromMonth, this.selectedToMonth, this.selectedFromYear, this .selectedToYear]
            }  
            const _dataAsb = await this._dsoCall(dsoAsb,"select", true);

            let a = Object.keys(_dataAsb[0]);
          
            let totalMonth = [];
            let totalAbs = 0;
            let labelsAbs = [];
            for (let i = 0; i < _dataAsb.length - 1 ; i++) {
              labelsAbs.push(_dataAsb[i].MONTH)
            }
            for (let i = 0; i < _dataAsb.length; i++) {
              let vitri = _dataAsb[i];
                let m = 0;
              if (_dataAsb[i].MONTH == 'Total') {
                for (let index = 1; index < a.length - 1; index++) {
                    m += vitri[a[index]]
                }
                totalAbs += m;
                totalMonth.push(m)
              }
            }

            this.totalAbsence = totalAbs;
            this.labelsAbs = labelsAbs;
            this.totalMonth= totalMonth;

            let m = _dataAsb.slice(1, _dataAsb.length-1)
            let arrAbs = [];
            let nameAbs=[];
            a.forEach(key => {
              if (key != 'MONTH' && key != '_rowstatus' ) {
                  let _data = m.map(q => q[key]);
                  arrAbs.push({ name: key, data: _data});
              } 
            });         
            this.arr= arrAbs;   
            let dataAbs = [];
            let data = _dataAsb[_dataAsb.length-1]
            for (let p = 1; p < a.length-1; p++) {
                
                nameAbs.push(a[p])
                dataAbs.push(data[a[p]])
            }
            this.nameAbs = nameAbs;
            this.dataAbs = dataAbs;
            console.log(this.arr);
            this.createdDetailAbs();
            this.createdTotalAbs();
          },
          async onSearch(){               
            this.getDataContractType();
            this.getDataSeniority();
            this.getDataDivision();
            this.getDataAge();
            this.getDataNewhireResign();
            this.getDataAbsence();
            this.getDataPosition();
          },
          async createdTotalAbs(){
                let dataOpsition= this.dataAbs;
                let nameOpsition=this.nameAbs;
                let data=[];
                let name=[];
                if (this.selectedOption == 1) {
                    data = this.dataAbs;
                    name = this.nameAbs;
                } else {
                    for (let u = 0; u < dataOpsition.length; u++) {
                        if (dataOpsition[u] != 0) {
                            data.push(dataOpsition[u])
                            name.push(nameOpsition[u])
                        }
                    }
                
                }

                
                //Chart donut

                this.dataPieAbs= data;
                this.optionPieAbs={
                  chart: {
                      type: 'pie',
                      height: 380,
                      
                  },
                  title: {
                      text: ''
                  },
                  // colors: this.colors,
                  plotOptions: {
                      pie: {
                          dataLabels: {
                            offset: -5
                          }
                      }
                  },
                  theme: {
                      monochrome: {
                          enabled: true
                      }
                  },
                  legend: {
                      formatter: function(val, opts) {
                          return val + " - " + opts.w.globals.series[opts.seriesIndex]
                      }
                  },
                    title: {
                      text: this.$t("percent_absence")
                  },
                  labels: name,
                  xaxis: {
                    style: {
                        colors:this.colors,
                        fontSize: '12px'
                    }
                  },
                  dataLabels: {
                    formatter(val, opts) {
                        const name = opts.w.globals.labels[opts.seriesIndex]
                        return [name, val.toFixed(1) + '%']
                    }
                    },
                    legend: {
                    show: false
                  }
                }

                this.dataTotalAbs=[
                    {
                        name: 'Total',
                        data: data
                    }
                ];
                this.optionTotalAbs = {
                  chart: {
                      type: 'bar',
                      height: 'auto'
                  },
                  plotOptions: {
                      bar: {
                          horizontal: true,
                      }
                  },
                  dataLabels: {
                          position: 'bottom',
                          enabled: false
                  },
                  xaxis: {
                      categories: name,
                      style: {
                          colors:this.colors,
                          fontSize: '12px'
                      }
                  },
                  dataLabels: {
                      enabled: true,
                      style: {
                          fontSize: '12px',
                          colors: ['#fff']
                      }
                  },
                  stroke: {
                      show: true,
                      width: 1,
                      colors: ['#fff']
                  },

                };
          },

          async createdDetailAbs(){
            this.dataAbsence = this.arr;
            this.optionAbsence = {
              chart: {
                type: 'bar',
                height: 400,
                stacked: true,
              },
              colors: this.colors,
              plotOptions: {
                bar: {
                    horizontal: true,
                },
              },
              stroke: {
                width: 1,
                colors: ['#fff']
              },
              title: {
                text: this.$t("absence")
              },
              xaxis: {
                categories: this.labelsAbs,
                labels: {
                    formatter: function (val) {
                    return val;
                    }
                },
                style:{
                    colors: this.colors,
                  }
              },
              yaxis: {
                title: {
                    text: undefined
                },
              },
              tooltip: {
                y: {
                    formatter: function (val) {
                    return  val;
                    }
                }
              },
              fill: {
                opacity: 1
              },
              legend: {
                position: 'bottom',
                horizontalAlign: 'left',
                offsetX: 40
              }         
            }    
          },
          async onSearch2(orgPK){
            let c = this.selectedOrg;
              if (orgPK != this.checkOrgPk) {
                this.selectedOrg = orgPK;
                this.checkOrgPk = orgPK
                this.selectedSum = 'SUMMARY'
                this.getDataContractType();
                this.getDataGender();
                this.getDataSeniority();
                this.getDataAge();
                this.getDataNewhireResign();
              }else{
                this.selectedOrg = this.selectedOrg2;
                this.getDataContractType();
                this.getDataGender();
                this.getDataSeniority();
                this.getDataAge();
                this.getDataNewhireResign();
              }
               
          }
        }
    }
</script>
<style  scoped>
    .backgr{
        background-color: #F3F4FA !important;
    }
    .borr{
      border: 1 solid #666;
      border-radius: 10px;
    }
    .borr2{
      background-image: linear-gradient( 135deg, #d9a7c7 10%, #fffcdc 100%);
      border: 1 solid #666;
      border-radius: 10px;
    }
    .borr3{
      background-image: linear-gradient( 135deg, #FDC830 10%, #F37335 100%);
      border: 1 solid #666;
      border-radius: 10px;
    }
    .box {
        /* background-color: #2B2D3E; */
        border: 1 solid #666;
        padding: 25px 20px;
        cursor: pointer;
        border-radius: 10px;
    }
    .total1{
      padding: 10px;
      align-self: center;
      text-align: center;
      
    }
    .total4{
      font-weight: 500;;
      padding: 10px;
      align-self: center;
      text-align: center;
      
    }
    .widthC{
      height: 373px;
    }
    .colortotal3{
      padding-bottom: 10px;
      color: #fc4a1a;
      font-size: 30px;
      font-weight: bold;
      text-align: center;
    }
    .colortotal4{
      padding-bottom: 10px;
      color: #C850F2;
      font-size: 30px;
      font-weight: bold;
      text-align: center;
    }
    .colortotal5{
      padding-bottom: 10px;
      color: #40C057;
      font-size: 30px;
      font-weight: bold;
      text-align: center;
    }
    
    .colortotal2{
      padding-bottom: 10px;
      color: #FFD200;
      font-size: 30px;
      font-weight: bold;
      text-align: center;
    }
    .colortotal1{
      padding-bottom: 10px;
      color: #0396FF;
      font-size: 30px;
      font-weight: bold;
      text-align: center;
    }
    .colortotal{
      padding-bottom: 10px;
      color: #f25081;
      font-size: 30px;
      font-weight: bold;
      text-align: center;
    }
    .sizeGender{
      color: black;
      font-weight: 300;
      font-size: 24px;
    }
    .box3 {
    background-image: linear-gradient( 135deg, #FFD3A5 10%, #FD6585 100%);
    }

    .box4 {
    background-image: linear-gradient( 135deg, #EE9AE5 10%, #5961F9 100%);
    }
    .box1 {
    background-image: linear-gradient( 135deg, #0396FF 10%, #ABDCFF 100%);
    }

    .box2 {
    background-image: linear-gradient( 135deg, #EF3B36 10%, #FFFFFF 100%);
    }
    .colorR{
       
      color: #fff;
      font-size: 30px;
      font-weight: bold;
      text-align: center;
    }
</style>